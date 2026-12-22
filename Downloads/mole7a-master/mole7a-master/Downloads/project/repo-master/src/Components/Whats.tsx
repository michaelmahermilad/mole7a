
"use client";

import { useState, type ReactNode } from "react";

const services = [
    { name: "حجز معمودية", icon: "👶", description: "طلب تحديد موعد للمعمودية" },
  { name: "افتقاد", icon: "🏠", description: "طلب افتقاد رعوي" },
  { name: "اعتراف", icon: "✝", description: "طلب تحديد موعد للاعتراف" },
  { name: "صلاة حميم", icon: "🙏", description: "طلب صلاة حميم" },
  { name: "تبريك منازل", icon: "⌂", description: "طلب صلاة وتبريك المنزل" },
    { name: "سر مسحة المرضى", icon: "✝", description: "طلب صلاة ومسحة للمريض" },

];

const priests = [
  "أبونا لوقا لبيب",
  "أبونا مرقس عبد المسيح",
  "أبونا صموئيل صموئيل",
  "أبونا ميخائيل فوزي",
  "أبونا أثناسيوس عوض",
  "أبونا مينا أديب",
  "أبونا بيشوي زاهر",
];

const periods = [
  { value: "صباحًا", time: "من 9 صباحًا إلى 12 ظهرًا" },
  { value: "ظهرًا", time: "من 12 ظهرًا إلى 4 مساءً" },
  { value: "مساءً", time: "من 4 مساءً إلى 9 مساءً" },
];

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+201284264273";

type FormData = {
  name: string;
  phone: string;
  address: string;
  service: string;
  priest: string;
  date: string;
  period: string;
  notes: string;
};

const initialData: FormData = {
  name: "",
  phone: "",
  address: "",
  service: "",
  priest: "",
  date: "",
  period: "",
  notes: "",
};

const inputClass =
  "w-full rounded-xl border border-[#e8dfd3] bg-white px-4 py-3.5 text-sm text-[#493f39] outline-none transition placeholder:text-stone-400 focus:border-[#7E1215] focus:ring-2 focus:ring-[#7E1215]/10";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#493f39]">
        {label} <span className="text-[#b18a45]">*</span>
      </label>
      {children}
      {error && <p className="text-xs font-medium text-red-700">{error}</p>}
    </div>
  );
}

function SectionTitle({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7E1215] text-sm font-bold text-white shadow-sm shadow-[#7E1215]/15">
        {number}
      </div>
      <div>
        <h2 className="font-bold text-[#7E1215]">{title}</h2>
        <p className="mt-1 text-xs text-stone-500">{description}</p>
      </div>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#eee7dc] py-3 last:border-0">
      <span className="text-sm text-stone-500">{label}</span>
      <span className="text-left text-sm font-semibold text-[#7E1215]">
        {value}
      </span>
    </div>
  );
}

export default function Whats() {
  const [form, setForm] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<"form" | "review" | "success">("form");

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  function updateField(field: keyof FormData, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));

    setErrors((previous) => {
      const updated = { ...previous };
      delete updated[field];
      return updated;
    });
  }

  function validate() {
    const newErrors: Record<string, string> = {};

    if (!form.name.trim() || form.name.trim().length < 3) {
      newErrors.name = "من فضلك أدخل الاسم بالكامل";
    }

    const cleanPhone = form.phone.replace(/\s+/g, "");

    if (!/^01[0125][0-9]{8}$/.test(cleanPhone)) {
      newErrors.phone = "أدخل رقم موبايل مصري صحيح";
    }

    if (!form.address.trim() || form.address.trim().length < 5) {
      newErrors.address = "من فضلك أدخل العنوان بالتفصيل";
    }

    if (!form.service) {
      newErrors.service = "من فضلك اختر الخدمة المطلوبة";
    }

    if (!form.priest) {
      newErrors.priest = "من فضلك اختر الأب الكاهن";
    }

    if (!form.date) {
      newErrors.date = "من فضلك حدد التاريخ";
    } else if (form.date < minDate) {
      newErrors.date = "لا يمكن اختيار تاريخ سابق";
    }

    if (!form.period) {
      newErrors.period = "من فضلك اختر الفترة المناسبة";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleReview() {
    if (validate()) {
      setStep("review");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    setStep("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function sendWhatsApp() {
    const message = `
*طلب خدمة كنسية*

*الاسم:* ${form.name}
*رقم الهاتف:* ${form.phone}
*العنوان:* ${form.address}

*الخدمة المطلوبة:* ${form.service}
*الأب الكاهن:* ${form.priest}

*التاريخ المطلوب:* ${form.date}
*الفترة المناسبة:* ${form.period}

*ملاحظات إضافية:*
${form.notes.trim() || "لا توجد"}

ــــــــــــــــــــــــــ
برجاء تأكيد إمكانية تحديد الموعد.
شكراً لحضراتكم 
    `.trim();

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setStep("success");
  }

  function resetForm() {
    setForm(initialData);
    setErrors({});
    setStep("form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main
      dir="rtl"
      className="w-full min-h-screen bg-[#f7f5f0] pb-12 text-[#493f39]"
    >
      {/* Header */}
      <header className=" relative overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-[#7E1215] via-[#741114] to-[#5f0d10] px-5 py-12 text-white shadow-lg shadow-[#5f0d10]/10">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-[#f1d9a8]/10" />
        <div className="absolute -left-10 -top-14 h-52 w-52 rounded-full border border-[#f1d9a8]/10" />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#e2c78f]/45 bg-white/[0.06] text-3xl text-[#e2c78f]">
            ✝
          </div>

          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#e2c78f]">
          لارسال طلبك عبر واتساب يرجي استكمال البيانات
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl">
            طلب الخدمات الكنسية
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-8 text-white/80">
            نسعد بخدمتكم. يمكنكم تسجيل طلب الخدمة وتحديد الموعد المناسب،
            وسنتواصل معكم لتأكيد التفاصيل.
          </p>

          <div className="mx-auto mt-7 h-px w-24 bg-[#e2c78f]/80" />
        </div>
      </header>

      <div className="mx-auto mt-5 W-[95%] px-4">
        {/* Progress */}
        {step !== "success" && (
          <div className="mb-5 flex items-center justify-center gap-3 rounded-2xl border border-[#eee7dc] bg-[#fffdfa] p-4 shadow-sm shadow-[#4a3422]/5">
            <div
              className={`flex items-center gap-2 text-xs font-bold ${
                step === "form" ? "text-[#7E1215]" : "text-[#9b7840]"
              }`}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#7E1215] text-white">
                1
              </span>
              البيانات
            </div>

            <div className="h-px w-12 bg-[#e8dfd3]" />

            <div
              className={`flex items-center gap-2 text-xs font-bold ${
                step === "review" ? "text-[#7E1215]" : "text-stone-400"
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full ${
                  step === "review"
                    ? "bg-[#7E1215] text-white"
                    : "bg-[#f2eee7] text-stone-400"
                }`}
              >
                2
              </span>
              المراجعة
            </div>
          </div>
        )}

        {/* Form */}
        {step === "form" && (
          <div className="space-y-5">
            <section className="rounded-2xl border border-[#eee7dc] bg-[#fffdfa] p-5 shadow-[0_8px_24px_rgba(74,54,34,0.06)] sm:p-8">
              <SectionTitle
                number="01"
                title="البيانات الشخصية"
                description="برجاء إدخال بيانات التواصل بدقة."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="الاسم بالكامل" error={errors.name}>
                  <input
                    className={inputClass}
                    placeholder="اكتب اسمك بالكامل"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                </Field>

                <Field label="رقم الموبايل" error={errors.phone}>
                  <input
                    className={inputClass}
                    type="tel"
                    inputMode="numeric"
                    placeholder="01xxxxxxxxx"
                    value={form.phone}
                    onChange={(e) =>
                      updateField(
                        "phone",
                        e.target.value.replace(/[^0-9]/g, "").slice(0, 11)
                      )
                    }
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="العنوان بالتفصيل" error={errors.address}>
                    <input
                      className={inputClass}
                      placeholder="المنطقة، الشارع، رقم المنزل، الدور..."
                      value={form.address}
                      onChange={(e) =>
                        updateField("address", e.target.value)
                      }
                    />
                  </Field>
                </div>
              </div>
              <p className="mt-5 rounded-xl border border-[#d9c39a]/50 border-r-2 border-r-[#b18a45] bg-[#fbf8f1] px-4 py-3 text-xs leading-6 text-[#695744]">
                ستصل رسالتك إلى الأب الكاهن. تأكد من إدخال رقم هاتفك بشكل صحيح
                حتى يمكننا التواصل معك لتأكيد الموعد.
              </p>
            </section>

            <section className="rounded-2xl border border-[#eee7dc] bg-[#fffdfa] p-5 shadow-[0_8px_24px_rgba(74,54,34,0.06)] sm:p-8">
              <SectionTitle
                number="02"
                title="الخدمة المطلوبة"
                description="اختر الخدمة التي ترغب في طلبها."
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {services.map((service) => {
                  const selected = form.service === service.name;

                  return (
                    <button
                      key={service.name}
                      type="button"
                      onClick={() => updateField("service", service.name)}
                      className={`flex items-center gap-4 rounded-xl border p-4 text-right transition ${
                        selected
                          ? "border-[#b18a45]/70 bg-[#fbf8f1] ring-2 ring-[#b18a45]/10"
                          : "border-[#eee7dc] bg-white hover:border-[#d7c39e] hover:bg-[#fffdfa]"
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${
                          selected
                            ? "bg-[#7E1215] text-[#e2c78f]"
                            : "bg-[#f5f0e7] text-[#9b7840]"
                        }`}
                      >
                        {service.icon}
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-bold text-[#7E1215]">
                          {service.name}
                        </p>
                        <p className="mt-1 text-xs text-stone-500">
                          {service.description}
                        </p>
                      </div>

                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          selected
                            ? "border-[#b18a45] bg-[#b18a45] text-white"
                            : "border-[#d8d0c4]"
                        }`}
                      >
                        {selected && <span className="text-xs">✓</span>}
                      </div>
                    </button>
                  );
                })}
              </div>

              {errors.service && (
                <p className="mt-3 text-xs text-red-700">{errors.service}</p>
              )}
            </section>

            <section className="rounded-2xl border border-[#eee7dc] bg-[#fffdfa] p-5 shadow-[0_8px_24px_rgba(74,54,34,0.06)] sm:p-8">
              <SectionTitle
                number="03"
                title="الأب الكاهن"
                description="اختر الأب الكاهن الذي ترغب في طلب الخدمة منه."
              />

              <Field label="اختيار الأب الكاهن" error={errors.priest}>
                <select
                  className={inputClass}
                  value={form.priest}
                  onChange={(e) => updateField("priest", e.target.value)}
                >
                  <option value="">اختر الأب الكاهن</option>
                  {priests.map((priest) => (
                    <option key={priest} value={priest}>
                      {priest}
                    </option>
                  ))}
                </select>
              </Field>
            </section>

            <section className="rounded-2xl border border-[#eee7dc] bg-[#fffdfa] p-5 shadow-[0_8px_24px_rgba(74,54,34,0.06)] sm:p-8">
              <SectionTitle
                number="04"
                title="الموعد المناسب"
                description="حدد اليوم والفترة الزمنية المناسبة لك."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="التاريخ المطلوب" error={errors.date}>
                  <input
                    type="date"
                    min={minDate}
                    className={inputClass}
                    value={form.date}
                    onChange={(e) => updateField("date", e.target.value)}
                  />
                </Field>

                <Field label="الفترة المناسبة" error={errors.period}>
                  <select
                    className={inputClass}
                    value={form.period}
                    onChange={(e) => updateField("period", e.target.value)}
                  >
                    <option value="">اختر الفترة</option>
                    {periods.map((period) => (
                      <option key={period.value} value={period.value}>
                        {period.value} — {period.time}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-5">
                <Field label="ملاحظات إضافية">
                  <textarea
                    className={`${inputClass} min-h-28 resize-y`}
                    placeholder="يرجي عدم كتابة اي تفاصيل شخصية  .."
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                  />
                </Field>
              </div>
            </section>

            <button
              type="button"
              onClick={handleReview}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#7E1215] px-6 py-4 font-bold text-white shadow-md shadow-[#7E1215]/15 transition hover:bg-[#681013] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b18a45] focus-visible:ring-offset-2"
            >
              مراجعة الطلب
              <span>←</span>
            </button>

            <p className="pb-4 text-center text-xs leading-6 text-stone-500">
              إرسال الطلب لا يعني تأكيد الموعد. سيتم التواصل معكم لتأكيد
              إمكانية تحديد الموعد المطلوب.
            </p>
          </div>
        )}

        {/* Review */}
        {step === "review" && (
          <section className="rounded-2xl border border-[#eee7dc] bg-[#fffdfa] p-5 shadow-[0_8px_24px_rgba(74,54,34,0.06)] sm:p-8">
            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f1e6] text-3xl text-[#9b7840]">
                ✓
              </div>
              <h2 className="text-2xl font-bold text-[#7E1215]">
                مراجعة الطلب
              </h2>
              <p className="mt-2 text-sm text-stone-500">
                برجاء التأكد من صحة البيانات قبل إرسال الطلب.
              </p>
            </div>

            <div className="rounded-xl border border-[#eee7dc] bg-[#fbf9f5] px-5 py-2">
              <Summary label="الاسم" value={form.name} />
              <Summary label="رقم الموبايل" value={form.phone} />
              <Summary label="العنوان" value={form.address} />
              <Summary label="الخدمة" value={form.service} />
              <Summary label="الأب الكاهن" value={form.priest} />
              <Summary label="التاريخ" value={form.date} />
              <Summary label="الفترة" value={form.period} />
              <Summary
                label="ملاحظات"
                value={form.notes.trim() || "لا توجد"}
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 rounded-xl border border-[#d8cdbb] px-5 py-4 font-bold text-[#7E1215] transition hover:border-[#b18a45]/60 hover:bg-[#fbf8f1]"
              >
                تعديل البيانات
              </button>

              <button
                type="button"
                onClick={sendWhatsApp}
                className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#5c8064] px-5 py-4 font-bold text-white transition hover:bg-[#4d7055]"
              >
                <span>إرسال عبر WhatsApp</span>
                <span>➤</span>
              </button>
            </div>
          </section>
        )}

        {/* Success */}
        {step === "success" && (
          <section className="rounded-2xl border border-[#eee7dc] bg-[#fffdfa] px-6 py-12 text-center shadow-[0_8px_24px_rgba(74,54,34,0.06)]">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf6ee] text-4xl text-[#198754]">
              ✓
            </div>

            <h2 className="text-2xl font-bold text-[#7E1215]">
              تم تجهيز طلبك!
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-stone-500">
              تم فتح WhatsApp برسالة تحتوي على بيانات طلبك. اضغط على زر
              الإرسال داخل WhatsApp لإتمام إرسال الطلب.
            </p>

            <button
              type="button"
              onClick={resetForm}
              className="mt-8 rounded-xl bg-[#7E1215] px-8 py-4 font-bold text-white transition hover:bg-[#681013]"
            >
              تقديم طلب جديد
            </button>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-8 text-center">
          <div className="mx-auto mb-3 h-px w-16 bg-[#b18a45]/70" />
          <p className="text-xs text-stone-500">
            نعمة و سلام و بركة الرب  تكون معكم 
          </p>
          <p className="mt-2 text-xs text-[#9b7840]">✝</p>
        </footer>
      </div>
    </main>
  );
}
