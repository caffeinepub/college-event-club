import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Event {
    title: string;
    date: string;
    description: string;
    posterUrl: string;
}
export interface PaymentDetails {
    paymentMethod: PaymentMethod;
    verificationStatus: VerificationStatus;
    transactionId: string;
}
export type PaymentStatus = {
    __kind__: "Completed";
    Completed: PaymentDetails;
} | {
    __kind__: "Pending";
    Pending: null;
};
export interface Registration {
    paymentStatus: PaymentStatus;
    name: string;
    email: string;
    phone: string;
    department: string;
}
export enum PaymentMethod {
    Cash = "Cash",
    Online = "Online",
    QRCode = "QRCode"
}
export enum VerificationStatus {
    Failed = "Failed",
    Verified = "Verified",
    Pending = "Pending"
}
export interface backendInterface {
    addEvent(title: string, date: string, description: string, posterUrl: string): Promise<void>;
    addGalleryImage(imageUrl: string): Promise<void>;
    getEvents(): Promise<Array<Event>>;
    getGallery(): Promise<Array<string>>;
    getRegistrations(): Promise<Array<Registration>>;
    register(name: string, email: string, phone: string, department: string, paymentMethod: PaymentMethod, transactionId: string | null): Promise<void>;
    updatePaymentStatus(email: string, transactionId: string, paymentMethod: PaymentMethod): Promise<void>;
    updateVerificationStatus(transactionId: string, status: VerificationStatus): Promise<void>;
}
