import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerForEvent } from "../../api/api";

import {
  X,
  CalendarDays,
  Clock,
  MapPin,
  Route,
  UserRound,
  Phone,
  Mail,
  Users,
  Bike,
  Activity,
  ShieldAlert,
  FileText,
  CheckCircle2,
  Check,
  AlertCircle,
} from "lucide-react";

type EventItem = {
  category: string;
  id: number;
  image: string;
  title: string;
  date: string;
  time: string;
  subtitle: string;
  location: string;
  distance: number;
  difficulty: string;
  price: string;
  filled: number;
  total: number;
};
type RegistrationFormData = {
  fullName: string;
  phone: string;
  email: string;
  riders: string;
  bikeType: string;
  experience: string;
  emergencyContact: string;
  specialNotes: string;
  safetyAgreed: boolean;
};

type Props = {
  event: EventItem;
  onClose: () => void;
};


const EventRegistrationModal = ({ event, onClose }: Props) => {
  const queryClient = useQueryClient();

  const registrationMutation = useMutation({
    mutationFn: registerForEvent,
    onSuccess: (response) => {
      console.log("Registration successful:", response);
      // Refresh event list
      queryClient.invalidateQueries({
        queryKey: ["events"],
      });

      // Refresh event details if you have a separate detail query
      queryClient.invalidateQueries({
        queryKey: ["event", event.id],
      });
    },

    onError: (error) => {
      console.log("Registration failed:", error);
    },
  });

  const {
    register,
    handleSubmit,
    // watch,
    formState: { errors },
  } = useForm<RegistrationFormData>({
    defaultValues: {
      riders: "1",
      bikeType: "Road Bike ",
      experience: "Beginner (0 - 10 km rides)",
      safetyAgreed: false,
    },
  });

  // const safetyAgreed = watch("safetyAgreed");
  console.log("selected event", event)
  const onSubmit: SubmitHandler<RegistrationFormData> = (data) => {
    console.log("submitted data", data)
    const registrationData = {
      ...data,
      event: event.id,
      riders: Number(data.riders),
    };
    console.log("reg", registrationData)
    registrationMutation.mutate(registrationData);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl max-h-[92vh] flex-col overflow-hidden rounded-3xl border border-gray-300 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* EVENT HEADER */}
        <div
          className="relative h-64 sm:h-72 shrink-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.15)), url(${event.image})`
          }}
        >

          {/* TOP BADGES */}
          <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">

            <span className="rounded-full bg-red-600 px-4 py-2 text-xs font-extrabold text-white">
              EVENT
            </span>

            <span className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white">
              <CheckCircle2 size={15} />
              {event.price === "Free Entry"
                ? "No Payment Required"
                : event.price}
            </span>

            <span className="rounded-full bg-black/70 px-4 py-2 text-xs font-semibold text-white">
              {event.category}
            </span>
          </div>

          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600"
          >
            <X size={23} />
          </button>

          {/* EVENT DETAILS */}
          <div className="absolute bottom-6 left-6 right-6 text-white">

            <h2 className="text-3xl sm:text-4xl font-extrabold">
              {event.title}
            </h2>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">

              <span className="flex items-center gap-2">
                <CalendarDays className="text-red-400" size={19} />
                {event.date}
              </span>

              <span className="flex items-center gap-2">
                <Clock className="text-red-400" size={19} />
                {event.time}
              </span>

              <span className="flex items-center gap-2">
                <MapPin className="text-red-400" size={19} />
                {event.location}
              </span>

              <span className="flex items-center gap-2">
                <Route className="text-red-400" size={19} />
                {event.distance} km · {event.difficulty}
              </span>

            </div>
          </div>
        </div>

        {/* REGISTRATION FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >

          {/* SCROLLABLE FORM CONTENT */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-10">

            {/* FORM HEADING */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-5">

              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  Participant Registration
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Please enter your contact and riding details to secure your spot.
                </p>
              </div>

              <span className="rounded-full bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-600">
                {Math.max(event.total - event.filled, 0)} spots left
              </span>

            </div>

            {/* INPUT FIELDS */}
            <div className="mt-7 pb-7 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

              {/* FULL NAME */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  FULL NAME <span className="text-red-600">*</span>
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4">
                  <UserRound size={19} className="text-gray-400" />

                  <input
                    type="text"
                    {...register("fullName", {
                      required: "Full name is required",
                    })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />

                </div>
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* PHONE */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  WHATSAPP / PHONE <span className="text-red-600">*</span>
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4">
                  <Phone size={19} className="text-gray-400" />

                  <input
                    type="tel"
                    maxLength={10}
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: "Enter a valid 10-digit Indian phone number",
                      },
                    })}
                    placeholder="e.g. 9876543210"
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />

                </div>
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  EMAIL ADDRESS <span className="text-red-600">*</span>
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4">
                  <Mail size={19} className="text-gray-400" />

                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                    placeholder="you@example.com"
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />

                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* NUMBER OF RIDERS */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  NUMBER OF RIDERS
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 ">
                  <Users size={19} className="text-gray-400" />

                  <select
                    style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}
                    {...register("riders")}
                    className="w-full appearance-none border-0 bg-transparent py-4 text-sm outline-none focus:outline-none focus:ring-0"
                  >
                    <option value="1">1 Rider (Individual)</option>
                    <option value="2">2 Riders</option>
                    <option value="3">3 Riders</option>
                    <option value="4">4 Riders</option>
                    <option value="5">5 Riders</option>
                  </select>
                </div>
              </div>

              {/* BIKE TYPE */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  BIKE YOU'LL RIDE
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4">
                  <Bike size={19} className="text-gray-400" />

                  <select
                    {...register("bikeType")}
                    style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}
                    className="w-full bg-transparent py-4 text-sm outline-none">
                    <option value="Road Bike">Road Bike</option>
                    <option value="Mountain Bike">Mountain Bike</option>
                    <option value="Hybrid Bike">Hybrid Bike</option>
                    <option value="Gravel Bike">Gravel Bike</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* EXPERIENCE */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  CYCLING EXPERIENCE
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4">
                  <Activity size={19} className="text-gray-400" />

                  <select
                    {...register("experience")}
                    style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  >
                    <option value="Beginner (0 - 10 km rides)">Beginner (0 - 10 km rides)</option>
                    <option value="Intermediate (30 - 60 km regular rides)" >Intermediate (30 - 60 km regular rides)</option>
                    <option value="Advanced (60+ km regular rides)">Advanced (60+ km regular rides)</option>
                  </select>
                </div>
              </div>

              {/* EMERGENCY CONTACT */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  EMERGENCY CONTACT <span className="font-normal text-gray-400">(optional)</span>
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4">
                  <ShieldAlert size={19} className="text-gray-400" />

                  <input
                    type="text"
                    placeholder="Name & Contact number"
                    {...register("emergencyContact")}
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />
                </div>
              </div>

              {/* SPECIAL NOTES */}
              <div>
                <label className="pb-2 block text-sm font-bold text-gray-700">
                  SPECIAL NOTES / DIETARY <span className="font-normal text-gray-400">(optional)</span>
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4">
                  <FileText size={19} className="text-gray-400" />

                  <input
                    type="text"
                    {...register("specialNotes")}
                    placeholder="e.g. Vegetarian breakfast, helmet size M"
                    className="w-full bg-transparent py-4 text-sm outline-none"
                  />
                </div>
              </div>

            </div>

            {/* SAFETY AGREEMENT */}
            <label className=" flex cursor-pointer items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5">

              <input
                type="checkbox"
                {...register("safetyAgreed", {
                  validate: (value) =>
                    value || "You must agree to the helmet and road safety pledge.",
                })}
                className="mt-1 h-5 w-5 accent-red-600 cursor-pointer"
              />

              <span className="text-sm leading-6 text-gray-600">
                <strong className="text-gray-900">
                  Safety & Helmet Agreement:
                </strong>{" "}
                I agree to wear a certified bicycle helmet throughout the ride,
                follow marshal instructions, obey traffic regulations, and ensure
                my bicycle is in sound mechanical condition.
              </span>

            </label>
            {/* ERROR MESSAGE */}
            {errors.safetyAgreed && (
              <div className="mt-3 flex items-center gap-2 text-sm font-medium text-orange-600">
                <AlertCircle size={18} />
                <span>{errors.safetyAgreed.message}</span>
              </div>
            )}
          </div>

          {/* FIXED FOOTER */}
          <div className="flex shrink-0 flex-col gap-4 border-t border-gray-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">

            <div className="flex flex-wrap items-center gap-3 text-sm">

              <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 font-bold text-emerald-600">
                <CheckCircle2 size={17} />
                {event.price === "Free Entry" ? "Free Registration" : event.price}
              </span>

              <span className="text-gray-400">
                •
              </span>

              <span className="text-gray-500">
                {event.price === "Free Entry"
                  ? "No payment required"
                  : "Payment details to be confirmed"}
              </span>

            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-gray-200 px-8 py-3 font-bold text-gray-600 transition hover:bg-gray-100"
              >
                CANCEL
              </button>

              <button
                type="submit"
                disabled={registrationMutation.isPending}
                style={{
                  backgroundColor: "#E7000B",
                  color: "#FFFFFF",
                }}
                className="flex items-center justify-center gap-2 rounded-full px-8 py-3 font-bold shadow-lg transition hover:opacity-90 active:scale-95 disabled:opacity-50"
              >
                <Check size={19} />
                {registrationMutation.isPending
                  ? "SUBMITTING..."
                  : "CONFIRM REGISTRATION"}
              </button>
            </div>

          </div>

        </form>
        {registrationMutation.isError && (
          <p className="text-sm pl-10 pb-10 text-red-600">
            Registration failed. Please try again.
          </p>
        )}
        {registrationMutation.isSuccess && (
          <p className="text-sm pl-10 pb-10 text-emerald-600">
            Registration successful!
          </p>
        )}
      </div>
    </div>
  );
};

export default EventRegistrationModal;
