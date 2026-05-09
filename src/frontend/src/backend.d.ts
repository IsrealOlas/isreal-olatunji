import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactSubmission {
    id: bigint;
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export interface Profile {
    bio: string;
    projects: Array<string>;
    name: string;
    contactEmail: string;
    skills: Array<string>;
}
export interface backendInterface {
    deleteContactSubmission(id: bigint): Promise<void>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getContactSubmission(id: bigint): Promise<ContactSubmission>;
    getProfile(): Promise<Profile>;
    submitContactForm(name: string, email: string, subject: string, message: string): Promise<bigint>;
    updateProfile(newProfile: Profile): Promise<void>;
}
