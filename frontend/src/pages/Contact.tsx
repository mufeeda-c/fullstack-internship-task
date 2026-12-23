import React, { useState } from 'react';
import {
    MapPin,
    Mail,
    Phone,
    Send,
    ChevronDown,
    MessageCircle,
    Clock,

} from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(formData);
    };


    const fieldStyle = "rounded-xl border border-gray-200/80 bg-[#f6f7f9] px-4 transition focus-within:border-gray-400 focus-within:bg-white";

    const labelStyle = "pb-2 block text-sm font-bold text-gray-700";

    const cardStyle = "flex items-start gap-4  rounded-2xl border border-gray-100 bg-[#fafafa] p-5";

    const iconStyle = "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white hover:bg-[#e11d48] hover:text-white text-[#e11d48]";

    return (
        <div>
            <section className="relative w-full min-h-[650px] bg-cover bg-center overflow-hidden rounded-b-[50%_12%]"
                style={{
                    backgroundImage: "url('https://images.openai.com/static-rsc-4/zhxh6L4Yegzbytl8C0YpY8Ip_Zm_pEw88Uy2EsUJUFAiLIeVLqnmVRHvfK6ZG_kwN0_CZTvZZYkL2v6i2wDJ4q_DdHN7AKF-XaGGCBhupLKlyL3zE0wB_YJpmAljHgR9D81_rRlloyYcRs6TExD5GuZd0AfICsiJqoIKRfJkWE8qymOwBS-ezog6I1ZJwdsC?purpose=fullsize')",
                }}>
                <div className='w-full flex justify-center'>
                    <div className=" lg:w-1/2 w-full h-full pt-60 text-center p-10 lg:pl-20">


                        <span className="text-7xl font-extrabold tracking-tight text-white">
                            Get in Touch
                        </span>

                        <br />

                        <span className="text-xl  font-semibold tracking-tight text-white">
                            We'd love to hear from you. Whether it's a question about our bikes, services, or just a friendly chat.                        </span>
                    </div>

                </div>
            </section>
            <section className="w-full bg-white px-25 py-14">

                <div className="mx-auto flex  flex-col lg:flex-row gap-10 justify-evenly">

                    {/* LEFT SIDE - CONTACT FORM */}

                    <div className="">

                        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
                            Send us a Message
                        </h2>

                        <p className="pt-1.5 pb-4 text-md text-gray-500">
                            Fill out the form below and we'll get back to you as soon as possible.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-7 space-y-5">

                            {/* Full Name */}

                            <div>
                                <label className={labelStyle}>Full Name</label>

                                <div className={fieldStyle}>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        required
                                        className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none"
                                    />
                                </div>
                            </div>

                            {/* Email and Phone */}

                            <div className="grid grid-cols-1  gap-4 sm:grid-cols-2 ">

                                <div>
                                    <label className={labelStyle}>Email Address</label>

                                    <div className={`${fieldStyle} `}>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            required
                                            className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none" />
                                    </div>
                                </div>

                                <div className='pb-4' >
                                    <label className={labelStyle}>Phone Number</label>

                                    <div className={fieldStyle}>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 98765 43210"
                                            className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none"
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* Subject */}

                            <div className='pb-4'>
                                <label className={labelStyle}>Subject</label>

                                <div className={`${fieldStyle} flex items-center`}>

                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}

                                        className="w-full bg-transparent py-3 text-xs text-gray-900 placeholder:text-gray-400 outline-none appearance-none cursor-pointer font-medium"
                                    >
                                        <option value="" disabled>Select a topic</option>
                                        <option value="general">General Inquiry</option>
                                        <option value="bikes">Bicycles & Accessories</option>
                                        <option value="service">Service & Repairs</option>
                                        <option value="events">Cycling Events & Rides</option>
                                    </select>

                                    <ChevronDown className="h-4 w-4 shrink-0 text-gray-500" />

                                </div>
                            </div>

                            {/* Message */}

                            <div className='pb-4'>
                                <label className={labelStyle}>Message</label>

                                <div className={`${fieldStyle} p-4`}>
                                    <textarea
                                        name="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="How can we help you today?"
                                        required
                                        className="w-full resize-none bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}

                            <button
                                style={{ backgroundColor: "#000000" }}
                                type="submit"
                                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-gray-800 active:scale-[0.99]"
                            >
                                Send Message
                                <Send className="h-3.5 w-3.5" />
                            </button>

                        </form>
                    </div>


                    {/* RIGHT SIDE - CONTACT INFORMATION */}

                    <div className="">

                        <h2 className="text-2xl pb-4 font-bold tracking-tight text-gray-900">
                            Contact Information
                        </h2>

                        <div className=" space-y-4">

                            {/* Store Address */}
                            <div className='pb-4'>
                                <div className={cardStyle} >

                                    <div className={iconStyle}>
                                        <MapPin className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <h3 className="text-md font-bold text-gray-900">
                                            Visit Our Store
                                        </h3>

                                        <p className="mt-1 text-md text-gray-500">
                                            Boatrider Sports Pvt. Ltd
                                        </p>

                                        <p className="mt-0.5 text-md leading-relaxed text-gray-500">
                                            16/1040, Pushpa Junction, Francis Road, Calicut, Kerala - 673 002
                                        </p>
                                    </div>

                                </div>
                            </div>



                            {/* Email */}
                            <div className='pb-4'>
                                <div className={cardStyle}>

                                    <div className={iconStyle}>
                                        <Mail className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <h3 className="text-md font-bold text-gray-900">
                                            Email Us
                                        </h3>

                                        <p className="mt-1 text-md text-gray-500">
                                            For general inquiries:
                                        </p>

                                        <a
                                            href="mailto:boatridersportsclt@gmail.com"
                                            className="mt-1 inline-block text-md font-bold text-gray-900 hover:underline"
                                        >
                                            boatridersportsclt@gmail.com
                                        </a>
                                    </div>

                                </div>

                            </div>

                            {/* Mobile & WhatsApp Card */}
                            <div className='pb-4'>

                                <div className="flex flex-wrap  items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-[#fafafa] p-5 sm:flex-nowrap">

                                    <div className="flex items-start gap-4">

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white hover:bg-[#e11d48] hover:text-white text-[#e11d48]">
                                            <Phone className="h-5 w-5" />
                                        </div>

                                        <div>
                                            <h3 className="text-md font-bold text-gray-900">
                                                Mobile & WhatsApp
                                            </h3>

                                            <p className="mt-1 text-sm] text-gray-500">
                                                Mon-Sat from 10am to 8pm (Sun Closed):
                                            </p>

                                            <p className="mt-2 text-md font-extrabold text-gray-900">
                                                +91 95265 11511
                                            </p>

                                            <span className="mt-2 inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                                                Choose Call / WhatsApp
                                            </span>
                                        </div>

                                    </div>

                                    <div className="flex shrink-0 items-center gap-2.5">

                                        <a href="https://wa.me/919526511511"
                                            className="flex items-center gap-1.5 rounded-full !bg-[#12b76a] px-4 py-2 text-xs font-bold !text-white transition hover:!bg-[#0e9f5c]"
                                        >
                                            <MessageCircle className="h-4 w-4 text-white" />
                                            WhatsApp
                                        </a>

                                        <a
                                            href="tel:+919526511511"
                                            className="flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-bold !text-white transition hover:!bg-gray-800"
                                        >
                                            <Phone className="h-3.5 w-3.5 text-white" />
                                            Call
                                        </a>

                                    </div>

                                </div>

                            </div>

                            {/* Landline Card */}
                            <div className='pb-4'>

                                <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-[#fafafa] p-5">

                                    <div className="flex h-11 w-11 shrink-0 hover:bg-[#e11d48] hover:text-white items-center justify-center rounded-xl border border-gray-100 bg-white text-[#e11d48]">
                                        <Phone className="h-5 w-5" />
                                    </div>

                                    <div>

                                        <h3 className="text-xs font-extrabold text-gray-900">
                                            Landline
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Direct office dial (Mon-Sat 10am to 8pm):
                                        </p>

                                        <div className="mt-2 flex flex-wrap items-center gap-2.5">

                                            <a
                                                href="tel:+914954850666"
                                                className="text-sm font-extrabold text-gray-900 hover:underline"
                                            >
                                                0495 4850666
                                            </a>

                                            <a
                                                href="tel:+914954850666"
                                                className="rounded-md bg-gray-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700 hover:bg-gray-300"
                                            >
                                                Tap to call
                                            </a>

                                        </div>

                                    </div>

                                </div>
                            </div>


                            {/* Opening Hours Card */}

                            <div className="relative overflow-hidden rounded-2xl bg-black p-7 text-white">

                                <Clock className="pointer-events-none absolute -bottom-5 right-8 h-36 w-36 text-white/[0.08]" />

                                <h3 className="relative text-lg font-extrabold">
                                    Opening Hours
                                </h3>

                                <div className="relative mt-5 space-y-3 text-sm">

                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-gray-300">
                                            Monday - Saturday
                                        </span>

                                        <span className="font-bold">
                                            10:00 AM - 8:00 PM
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-gray-300">
                                            Sunday
                                        </span>

                                        <span className="font-bold text-[#ff4d4f]">
                                            Closed
                                        </span>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>
            <section className="w-full">
                <div className="h-[380px] w-full  overflow-hidden ">
                    {/* GOOGLE MAPS SATELLITE IFRAME */}
                    <iframe
                        title="Boatrider Sports Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3541.287250595887!2d75.78213747452286!3d11.24302585041498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6596b4044716b%3A0xcc9e722a120ccb24!2sBoatrider%20Sports!5e1!3m2!1sen!2sin!4v1768884767688!5m2!1sen!2sin"
                        className="h-full w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />

                </div>
            </section>
        </div>
    )
}

export default Contact