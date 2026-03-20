import { Phone, Mail, MapPin, Building2, User, Share2 } from "lucide-react";

import { Instagram, Facebook, Youtube } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { useState } from "react";

export default function ProfileCard() {
  const [openForm, setOpenForm] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    designation: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (
      !formData.firstName ||
      !formData.company ||
      !formData.email ||
      !formData.phone
    ) {
      alert("Please fill all required fields ❌");
      return;
    }

    try {
      setLoading(true);

      const formBody = new URLSearchParams();

      formBody.append("firstName", formData.firstName);
      formBody.append("lastName", formData.lastName);
      formBody.append("company", formData.company);
      formBody.append("designation", formData.designation);
      formBody.append("email", formData.email);
      formBody.append("phone", formData.phone);
      formBody.append("notes", formData.notes);

      await fetch(
        "https://script.google.com/macros/s/AKfycbwAquflOkl0lgcPsOCfuB7bdp-UAQQmDd2yezaKz1gNlKSc0T-jVz02jmJscaKbcOoi/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: formBody,
        }
      );

      alert("Submitted successfully 🎉");
      setOpenForm(false);
    } catch (err) {
      alert("Error ❌");
    } finally {
      setLoading(false);
    }
  };

  const downloadVCard = () => {
    const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:upDate
ORG:UpDt Education Technology Private Limited
TITLE:Corporate Training & Internship
TEL;TYPE=CELL:+918109718211
EMAIL:internship@updats.in
ADR:;;Ground Floor, Plaza Shop No. 03, Near Udhyog Bhawan, Ring Road 01, Telibandha, Raipur, Chhattisgarh 492001;;;; 
END:VCARD`;

    const blob = new Blob([vCardData], { type: "text/vcard" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "upDate-contact.vcf";
    a.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Banner */}
        <div className="relative">
          {/* Banner */}
          <div className="h-40 w-full bg-gradient-to-r from-red-600 to-black flex flex-col items-center justify-center text-white text-center px-4 pb-8">
            <h1 className="text-2xl font-bold">
              Welcome To <span className="bg-red-500 text-white">upDate</span>{" "}
            </h1>
            <p className="text-sm mt-1 opacity-90">
              <span className="text-red-500">A</span>n IIT{" "}
              <span className="text-red-500">P</span>atna{" "}
              <span className="text-red-500">A</span>lumni{" "}
              <span className="text-red-500">I</span>nitiative
            </p>
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -bottom-10 transform -translate-x-1/2">
            <div className="w-24 h-24 rounded-full bg-red-500 border-4 border-black flex items-center justify-center text-xl font-bold shadow-lg text-white">
              upDate
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-14 pb-6 px-5 text-center">
          <h2 className="text-xl font-bold tracking-wide">KIRTAN SAHU</h2>
          <p className="text-gray-600 text-sm">CEO</p>

          {/* Buttons */}
          <div className="mt-4 flex gap-3">
            {/* Call */}
            <a
              href="tel:+918109718211"
              className="flex-1 bg-red-500 text-white py-2 rounded-full flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              <span className="hidden sm:inline">Call</span>
            </a>

            {/* Email */}
            <a
              href="mailto:internship@updats.in"
              className="flex-1 bg-black text-white py-2 rounded-full flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              <span className="hidden sm:inline">Email</span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918109718211"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-500 text-white py-2 rounded-full flex items-center justify-center gap-2"
            >
              <FaWhatsapp size={18} />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>

          {/* Info Cards */}
          <div className="mt-6 space-y-3 text-left">
            <div className="bg-gradient-to-r from-red-600 to-black text-white p-3 rounded-xl flex items-center gap-3">
              <Building2 /> upDate
            </div>

            <div className="bg-gradient-to-r from-red-600 to-black text-white p-3 rounded-xl flex items-center gap-3">
              <Phone /> +91-8109718211
            </div>

            <div className="bg-gradient-to-r from-red-600 to-black text-white p-3 rounded-xl flex items-center gap-3">
              <Mail /> internship@updats.in
            </div>

            <div className="bg-gradient-to-r from-red-600 to-black text-white p-3 rounded-xl flex items-center gap-3">
              <MapPin /> Raipur, Chhattisgarh
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 space-y-2">
            <button
              onClick={downloadVCard}
              className="w-full bg-red-500 text-white py-2 rounded-full flex items-center justify-center gap-2"
            >
              <User size={16} /> Add To Contacts
            </button>

            <button
              onClick={() => setOpenForm(true)}
              className="w-full bg-black text-white py-2 rounded-full flex items-center justify-center gap-2"
            >
              <Share2 size={16} /> Exchange Contact
            </button>
          </div>

          {/* Social */}
          <div className="mt-6 bg-gradient-to-r from-red-600 to-black p-4 rounded-xl text-white">
            <h3 className="font-semibold mb-3 text-center">FIND ME ON</h3>

            <div className="flex justify-center gap-5">
              {/* Instagram */}
              <a href="#">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                  alt="Instagram"
                  className="w-10 h-10 rounded-full hover:scale-110 transition"
                />
              </a>

              {/* Facebook */}
              <a href="#">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                  alt="Facebook"
                  className="w-10 h-10 rounded-full hover:scale-110 transition"
                />
              </a>

              {/* YouTube */}
              <a href="#">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png"
                  alt="YouTube"
                  className="w-10 h-10 rounded-full hover:scale-110 transition"
                />
              </a>
            </div>
          </div>

          {/* About */}
          <div className="mt-6 bg-gray-50 p-4 rounded-xl text-sm text-gray-700">
            <h3 className="font-bold text-base md:text-xl mb-2">ABOUT US</h3>

            <p className="font-semibold text-gray-900 mb-2">
              Welcome to upDate
            </p>

            <p className="mb-2">
              Transforming learners into corporate-ready professionals
            </p>

            <p className="mb-2">
              upDate is an industry-focused EdTech initiative led by IIT Alumni,
              committed to bridging the gap between academic learning and
              real-world industry demands through practical, job-oriented
              certification programs.
            </p>

            <p className="font-medium text-gray-900">
              We don’t just teach — we prepare you for the corporate world.
            </p>
          </div>

          {/* Gallery */}
          {/* <div className="mt-6">
            <h3 className="font-semibold mb-2">GALLERY</h3>
            <img
              src="https://images.unsplash.com/photo-1600585154084-4e5fe7c39198"
              className="rounded-xl"
            />
          </div> */}

          {/* Map */}
          <div className="mt-6">
            <h3 className="font-bold text-base md:text-xl mb-2">
              Find Us Here
            </h3>

            {/* Map (working embed using address) */}
            <div className="rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3220.227628604681!2d81.6628341!3d21.231859399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd7d8b9f13fd%3A0xd83661d6629a66cc!2supDt%20Education%20Technology%20Private%20Limited!5e1!3m2!1sen!2sin!4v1773981578998!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Your original short link */}
            <a
              href="https://maps.app.goo.gl/dL84fKvzij78xTLz5"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center mt-3 bg-red-500 text-white py-2 rounded-full"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
        <div className="mt-1 px-2 text-center text-xs text-gray-500 pb-4">
          © 2026 upDt Education Technology  Pvt. Ltd.
          All rights reserved.
        </div>
      </div>

      {openForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] max-w-md rounded-2xl p-5 relative">
            {/* Close Button */}
            <button
              onClick={() => setOpenForm(false)}
              className="absolute top-2 right-3 text-gray-900 text-2xl"
            >
              ×
            </button>

            <h2 className="text-lg font-bold mb-4 text-center">
              Connect with Shishir Singh
            </h2>

            <div className="space-y-3 text-sm">
              <input
                name="firstName"
                placeholder="First Name *"
                className="w-full border p-2 rounded"
                onChange={handleChange}
              />

              <input
                name="lastName"
                placeholder="Last Name"
                className="w-full border p-2 rounded"
                onChange={handleChange}
              />

              <input
                name="company"
                placeholder="Company Name *"
                className="w-full border p-2 rounded"
                onChange={handleChange}
              />

              <input
                name="designation"
                placeholder="Designation"
                className="w-full border p-2 rounded"
                onChange={handleChange}
              />

              <input
                name="email"
                placeholder="Email *"
                className="w-full border p-2 rounded"
                onChange={handleChange}
              />

              <input
                name="phone"
                placeholder="Contact Number *"
                className="w-full border p-2 rounded"
                onChange={handleChange}
              />

              <textarea
                name="notes"
                placeholder="Notes"
                className="w-full border p-2 rounded"
                onChange={handleChange}
              />

              <button
                onClick={handleSubmit}
                className="w-full bg-red-500 text-white py-2 rounded-full mt-2"
              >
                {loading ? "Submitting..." : "Exchange Contact"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
