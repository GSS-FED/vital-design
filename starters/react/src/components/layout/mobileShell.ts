/**
 * 手機頂列設定（vd-rules/patterns/responsive.md topbar；依 BizForm 手機版）。
 * 各產品改這裡就好：沒有全域建立的產品把 create 設成 null；有全站搜尋的產品填 onSearch。
 */
export const MOBILE_SHELL = {
  productName: 'Vital 設備報修',
  logo: '/images/vital-logo-text-h.svg',
  /** 全域建立：頂列「＋」與側欄最上方的整寬按鈕 */
  create: { label: '新增報修', path: '/repairs/new' } as {
    label: string;
    path: string;
  } | null,
  /** 全站搜尋：本 POC 沒有，頂列中間改放 Logo */
  onSearch: null as (() => void) | null,
  userName: '黃柏翰',
};
