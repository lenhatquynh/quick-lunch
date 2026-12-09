/** 35000 -> "35k", 6500 -> "6.5k", 1200000 -> "1.2tr" */
export function formatMoney(amount: number) {
  if (amount >= 1_000_000) {
    return `${Number((amount / 1_000_000).toFixed(1))}tr`;
  }
  return `${Number((amount / 1000).toFixed(1))}k`;
}

/**
 * Nhập theo đơn vị ngàn đồng: "35" -> 35000, "6.5" -> 6500.
 * Vẫn chấp nhận số VNĐ đầy đủ: "35.000" -> 35000, và số nguyên >= 1000
 * ("35000") cũng coi là VNĐ để không biến thành 35 triệu.
 * Trả về null khi không có số.
 */
export function parseThousands(input: string): number | null {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/(vnđ|vnd|đ|k)/g, "")
    .replace(/\s/g, "");

  if (!cleaned) return null;

  // "35.000" / "35,000" -> đã là VNĐ đầy đủ
  if (/^\d+([.,]\d{3})+$/.test(cleaned)) {
    return Number(cleaned.replace(/[.,]/g, ""));
  }

  const value = Number(cleaned.replace(",", "."));
  if (Number.isNaN(value)) return null;

  // Số nguyên lớn ("35000") gần như chắc chắn đã là VNĐ
  if (!cleaned.includes(".") && !cleaned.includes(",") && value >= 1000) {
    return Math.round(value);
  }

  return Math.max(0, Math.round(value * 1000));
}

/** 35000 -> "35" để hiển thị lại trong ô nhập */
export function toThousandsInput(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return "";
  return String(amount / 1000);
}
