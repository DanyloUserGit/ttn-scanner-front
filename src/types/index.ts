export interface ScanI {
    id: number;
    ttn: string;
    createdAt: string;
    status: string;
    orderId: string;
    statusTTN: boolean;
}
export type NotificationType = "success" | "process" | "error" | "duplicate";