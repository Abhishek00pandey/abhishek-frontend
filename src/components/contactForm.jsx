import { useState } from "react";

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  // Basic validation
  const validate = () => {
    const err = {};

    if (!values.name.trim()) err.name = "Name is required";
    if (!values.email.trim()) err.email = "Email is required";
    else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(values.email))
      err.email = "Invalid email";

    if (!values.phone.trim()) err.phone = "Phone is required";
    else if (!/^[0-9]{7,15}$/.test(values.phone))
      err.phone = "Phone must be digits only";

    if (!values.message.trim()) err.message = "Message is required";

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) return;

    setLoading(true);
    setSuccess(false);

    try {
      const response = await fetch(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        }
      );

      if (!response.ok) throw new Error("Failed to submit form");

      setSuccess(true);
      setValues({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      alert("Error submitting form");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="w-full py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

        {success && (
          <div className="p-3 mb-5 bg-green-100 text-green-700 border border-green-300 rounded">
            Form Submitted ✅
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-8 rounded-xl shadow"
        >
          <div className="flex flex-col">
            <label className="font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              className="border p-2 rounded mt-1"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className="font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              className="border p-2 rounded mt-1"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className="font-medium">Phone</label>
            <input
              type="text"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              className="border p-2 rounded mt-1"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}
          </div>

          <div className="flex flex-col md:col-span-2">
            <label className="font-medium">Message</label>
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              className="border p-2 rounded mt-1 min-h-[120px]"
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
    </section>
  );
}
