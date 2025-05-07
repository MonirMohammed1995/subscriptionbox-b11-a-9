import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 lg:px-24">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8 md:p-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Get in Touch</h2>
        <p className="text-center text-gray-600 mb-12">
          We'd love to hear from you. Whether you have a question about features, pricing, or anything else,
          our team is ready to answer all your questions.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Contact Information</h3>
              <p className="text-gray-600 mt-2">Reach out to us via any of the methods below.</p>
            </div>
            <div>
              <p className="text-gray-800 font-medium">📧 Email:</p>
              <p className="text-gray-600">support@yourcompany.com</p>
            </div>
            <div>
              <p className="text-gray-800 font-medium">📞 Phone:</p>
              <p className="text-gray-600">+880 123 456 7890</p>
            </div>
            <div>
              <p className="text-gray-800 font-medium">📍 Address:</p>
              <p className="text-gray-600">
                123 Business Avenue,<br />
                Level 5, Dhaka 1212, Bangladesh
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full mt-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                name="email"
                required
                className="w-full mt-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                name="message"
                rows="5"
                required
                className="w-full mt-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
