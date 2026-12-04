const excludedSaleStatuses = new Set(['Void', 'Gagal', 'Menunggu']);

export function expectedCashForShift(shift, sales = [], cashMovements = [], discountRequests = []) {
  if (!shift || typeof shift.id !== 'string') return 0;
  const requestsBySale = new Map();
  for (const request of discountRequests) {
    if (!request.saleId) continue;
    const requests = requestsBySale.get(request.saleId) || [];
    requests.push(request);
    requestsBySale.set(request.saleId, requests);
  }
  const cashSales = sales
    .filter((sale) => !excludedSaleStatuses.has(sale.status))
    .reduce((total, sale) => {
      const payments = sale.payments || [];
      const cashPaymentsForShift = payments.filter(
        (payment) => payment.method === 'Tunai' && (payment.shiftId || sale.shiftId) === shift.id,
      );
      const cashForShift = cashPaymentsForShift.reduce(
        (sum, payment) => sum + Math.max(0, Number(payment.amount) || 0),
        0,
      );
      const totalPaid = payments.reduce(
        (sum, payment) => sum + Math.max(0, Number(payment.amount) || 0),
        0,
      );
      const requests = requestsBySale.get(sale.id) || [];
      const saleRequests = requests.filter((request) => request.scope === 'sale');
      const relevantRequests = saleRequests.length ? saleRequests : requests;
      const requestedDiscount = relevantRequests.reduce((sum, request) => {
        if (request.approvalStatus === 'approved') return sum;
        const baseAmount = Math.max(0, Number(request.baseAmount) || 0);
        const amount =
          request.scope === 'sale'
            ? Number(request.value) || 0
            : request.kind === 'percent'
              ? Math.round((baseAmount * (Number(request.value) || 0)) / 100)
              : Math.min(baseAmount, Number(request.value) || 0);
        return sum + Math.max(0, amount);
      }, 0);
      const approvalStatus = relevantRequests.length
        ? relevantRequests.some((request) => request.approvalStatus !== 'approved')
          ? 'pending'
          : 'approved'
        : sale.discountApprovalStatus;
      const discount = relevantRequests.length
        ? requestedDiscount
        : Math.max(0, Number(sale.discount) || 0);
      const saleTotal = Math.max(0, Number(sale.total) || totalPaid);
      const unapprovedCashDiscount =
        approvalStatus && approvalStatus !== 'approved'
          ? saleTotal > 0
            ? Math.round((discount * cashForShift) / saleTotal)
            : cashPaymentsForShift.length
              ? discount
              : 0
          : 0;
      return total + cashForShift + unapprovedCashDiscount;
    }, 0);
  const movementTotal = cashMovements
    .filter(
      (movement) =>
        movement.shiftId === shift.id &&
        movement.approvalStatus !== 'pending' &&
        movement.approvalStatus !== 'rejected',
    )
    .reduce((total, movement) => {
      const amount = Number(movement.amount) || 0;
      return total + (movement.type === 'in' ? amount : -amount);
    }, 0);
  return (Number(shift.openingCash) || 0) + cashSales + movementTotal;
}
