import type { TagProps } from '@/components/tag/Tag';

/** 狀態顏色存在資料裡（使用者從色票選的 Tag color＋variant），頁面不依名稱換色。見 vd-rules/components/status.md */
export type StatusColor = NonNullable<TagProps['color']>;
export type StatusVariant = 'solid' | 'tint';

export interface RepairStatus {
  id: string;
  label: string;
  color: StatusColor;
  variant: StatusVariant;
}

/** 系統預設狀態與建議色（status.md statusDefaults） */
export const STATUSES: RepairStatus[] = [
  { id: 'pending', label: '待處理', color: 'gold', variant: 'tint' },
  {
    id: 'unassigned',
    label: '未指派',
    color: 'default',
    variant: 'tint',
  },
  {
    id: 'processing',
    label: '處理中',
    color: 'blue',
    variant: 'solid',
  },
  { id: 'done', label: '已完成', color: 'green', variant: 'solid' },
  { id: 'rejected', label: '已退回', color: 'red', variant: 'tint' },
  {
    id: 'closed',
    label: '已結案',
    color: 'default',
    variant: 'solid',
  },
];

export const CATEGORIES = [
  '空調',
  '電腦設備',
  '水電',
  '影印機',
  '門禁',
  '其他',
] as const;
export type Category = (typeof CATEGORIES)[number];

export const PEOPLE = [
  '王志明',
  '林雅婷',
  '陳冠宇',
  '張美玲',
] as const;

export const URGENCY = [
  { value: 'low', label: '一般' },
  { value: 'mid', label: '急件' },
  { value: 'high', label: '特急' },
] as const;
export type Urgency = (typeof URGENCY)[number]['value'];

export interface RepairRecord {
  id: string;
  time: string;
  handler: string;
  action: string;
  note: string;
}

export interface Repair {
  id: string;
  no: string;
  equipment: string;
  category: Category;
  statusId: string;
  assignee: string | null;
  applicant: string;
  appliedAt: string;
  location: string;
  urgency: Urgency;
  description: string;
  attachments: string[];
  records: RepairRecord[];
}

const equipments: [string, Category, string][] = [
  ['3F 會議室冷氣', '空調', '總部 3F 大會議室'],
  ['財務部印表機 HP-M428', '影印機', '總部 5F 財務部'],
  ['大門門禁讀卡機', '門禁', '總部 1F 大廳'],
  ['研發部筆電 #A102', '電腦設備', '總部 6F 研發部'],
  ['茶水間飲水機', '水電', '總部 4F 茶水間'],
  ['B1 停車場照明', '水電', '總部 B1'],
  ['業務部桌機 #S014', '電腦設備', '總部 2F 業務部'],
  ['2F 影印機 Ricoh', '影印機', '總部 2F 影印區'],
  ['機房精密空調', '空調', '總部 7F 機房'],
  ['會議室投影機', '其他', '總部 3F 小會議室'],
  ['側門門禁', '門禁', '總部 1F 側門'],
  ['人資部電話總機', '其他', '總部 5F 人資部'],
  ['5F 廁所水龍頭', '水電', '總部 5F'],
  ['設計部螢幕 #D07', '電腦設備', '總部 6F 設計部'],
  ['員工餐廳冷氣', '空調', '總部 B1 餐廳'],
  ['倉庫鐵捲門', '其他', '新店倉庫'],
  ['客服中心耳機', '電腦設備', '總部 2F 客服中心'],
  ['頂樓水塔', '水電', '總部頂樓'],
  ['4F 影印機', '影印機', '總部 4F'],
  ['電梯監控螢幕', '其他', '總部 1F 警衛室'],
  ['財務部冷氣', '空調', '總部 5F 財務部'],
  ['訓練教室電腦', '電腦設備', '總部 3F 訓練教室'],
  ['地下室抽水馬達', '水電', '總部 B2'],
];

const statusCycle = [
  'pending',
  'processing',
  'unassigned',
  'done',
  'processing',
  'rejected',
  'closed',
  'pending',
];
const applicants = ['黃柏翰', '吳佳穎', '李承恩', '蔡宜蓁', '許家豪'];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export const REPAIRS: Repair[] = equipments.map(
  ([equipment, category, location], i) => {
    const day = 23 - Math.floor(i / 2);
    const statusId = statusCycle[i % statusCycle.length]!;
    const assignee =
      statusId === 'unassigned' || statusId === 'pending'
        ? null
        : PEOPLE[i % PEOPLE.length]!;
    const date = `2026/11/${pad(day)}`;
    const records: RepairRecord[] =
      assignee === null
        ? []
        : [
            {
              id: `${i}-1`,
              time: `${date} 09:${pad(10 + i)}`,
              handler: '系統',
              action: '指派',
              note: `指派給 ${assignee}`,
            },
            {
              id: `${i}-2`,
              time: `${date} 10:${pad(20 + i)}`,
              handler: assignee,
              action: '到場檢查',
              note: '已到現場確認故障情形，需更換零件。',
            },
            {
              id: `${i}-3`,
              time: `2026/11/${pad(Math.min(day + 1, 24))} 14:05`,
              handler: assignee,
              action: '更換零件',
              note: '零件已叫貨，預計 2 個工作天到貨。',
            },
          ];
    return {
      id: `r${i + 1}`,
      no: `RP202611${pad(day)}${pad(i + 1)}`,
      equipment,
      category,
      statusId,
      assignee,
      applicant: applicants[i % applicants.length]!,
      appliedAt: date,
      location,
      urgency: (['low', 'mid', 'low', 'high'] as const)[i % 4]!,
      description: `${equipment}運作異常，${i % 2 ? '開機後無反應，指示燈不亮。' : '使用時發出異音並有異味，請盡快派員檢查。'}`,
      attachments:
        i % 3 === 0 ? ['現場照片-1.jpg', '故障說明.pdf'] : [],
      records,
    };
  },
);

export function findStatus(id: string): RepairStatus {
  return STATUSES.find((s) => s.id === id) ?? STATUSES[0]!;
}
