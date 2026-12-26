import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

export interface EventRegistrationPayload {
    event: number;
    fullName: string;
    phone: string;
    email: string;
    riders: number;
    bikeType: string;
    experience: string;
    emergencyContact: string;
    specialNotes: string;
    safetyAgreed: boolean;
}
export interface ContactEnquiryPayload {
    fullName: string;
    email: string;
    message: string;
    phone: string;  
    subject: string;
}

export const getEvents = async (category: string, search: string) => {

    const response = await api.get("/api/events/", {
        params: {
            category: category,
            search: search,
        },
    });

    return response.data;
};
export const registerForEvent = async (data: EventRegistrationPayload) => {
    const response = await api.post("/api/events/register/", data);
    return response.data;
};

export const  submitContactEnquiry = async (data: ContactEnquiryPayload) => {
    const response = await api.post("/api/contact/", data);
    return response.data;
}