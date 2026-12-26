import { Send, ChevronDown, } from 'lucide-react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query'
import { submitContactEnquiry } from '../../api/api'

type ContactFormData = {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
};

const ContactForm = () => {
    const fieldStyle = "rounded-xl border border-gray-200/80 bg-[#f6f7f9] px-4 transition focus-within:border-gray-400 focus-within:bg-white";
    const labelStyle = "pb-2 block text-sm font-bold text-gray-700";
    const { register, handleSubmit, reset, formState: { errors }, } = useForm<ContactFormData>({
        defaultValues: {
            fullName: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        },
    });

    const contactMutation = useMutation({
        mutationFn: submitContactEnquiry,

        onSuccess: (response) => {
            console.log("Enquiry submitted successfully:", response);
            alert("Your message has been sent successfully!");
            reset();
        },

        onError: (error) => {
            console.error("Enquiry submission failed:", error);
            alert("Failed to send your message. Please try again.");
        },
    });

    const onSubmit: SubmitHandler<ContactFormData> = (data) => {
        console.log("submitted", data);
        contactMutation.mutate(data);
        reset(); // Reset the form after submission
    };

    return (
        <div>
            <div className="">

                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
                    Send us a Message
                </h2>

                <p className="pt-1.5 pb-4 text-md text-gray-500">
                    Fill out the form below and we'll get back to you as soon as possible.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-5">

                    {/* Full Name */}

                    <div>
                        <label className={labelStyle}>Full Name</label>

                        <div className={fieldStyle}>
                            <input
                                type="text"
                                {...register("fullName", {
                                    required: "Full name is required",
                                    minLength: {
                                        value: 3,
                                        message: "Name must contain at least 3 characters"
                                    }
                                })}
                                placeholder="John Doe"
                                className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none"
                            />

                        </div>
                        {errors.fullName && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.fullName.message}
                            </p>
                        )}
                    </div>

                    {/* Email and Phone */}

                    <div className="grid grid-cols-1  gap-4 sm:grid-cols-2 ">

                        <div>
                            <label className={labelStyle}>Email Address</label>

                            <div className={`${fieldStyle} `}>
                                <input
                                    type="email"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Enter a valid email address"
                                        }
                                    })}
                                    placeholder="john@example.com"

                                    className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none" />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className='pb-4' >
                            <label className={labelStyle}>Phone Number</label>

                            <div className={fieldStyle}>
                                <input
                                    type="tel"
                                    {...register("phone", {
                                        pattern: {
                                            value: /^[6-9]\d{9}$/,
                                            message: "Enter a valid 10-digit Indian phone number"
                                        }
                                    })}
                                    placeholder="+91 98765 43210"
                                    className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none"
                                />
                            </div>
                            {errors.phone && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.phone.message}
                                </p>
                            )}
                        </div>

                    </div>

                    {/* Subject */}

                    <div className='pb-4'>
                        <label className={labelStyle}>Subject</label>

                        <div className={`${fieldStyle} flex items-center`}>

                            <select
                                {...register("subject", {
                                    required: "Please select a subject"
                                })}
                                style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}

                                className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none appearance-none cursor-pointer font-medium"
                            >
                                <option value="" disabled>Select a topic</option>
                                <option value="general">General Enquiry</option>
                                <option value="bikes">Bicycles & Accessories</option>
                                <option value="service">Service & Repairs</option>
                                <option value="events">Cycling Events & Rides</option>
                            </select>

                            <ChevronDown className="h-4 w-4 shrink-0 text-gray-500" />

                        </div>
                        {errors.subject && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.subject.message}
                            </p>
                        )}
                    </div>

                    {/* Message */}

                    <div className='pb-4'>
                        <label className={labelStyle}>Message</label>

                        <div className={`${fieldStyle} p-4`}>
                            <textarea
                                {...register("message", {
                                    required: "Please enter a message",
                                    minLength: {
                                        value: 10,
                                        message: "Message must contain at least 10 characters"
                                    }
                                })}
                                rows={5}
                                placeholder="How can we help you today?"

                                className="w-full resize-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none"
                            />
                        </div>
                        {errors.message && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.message.message}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}

                    <button
                        style={{ backgroundColor: "#000000" }}
                        disabled={contactMutation.isPending}
                        type="submit"
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-gray-800 active:scale-[0.99]"
                    >
                         {contactMutation.isPending ? "Sending..." : "Send Message"}
                        <Send className="h-3.5 w-3.5" />
                    </button>

                </form>
            </div>

        </div>
    )
}

export default ContactForm