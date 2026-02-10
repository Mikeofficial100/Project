export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Our E-Commerce Store</h1>
          <p className="text-xl text-gray-600">Learn more about our mission and values</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-6">
            We are dedicated to providing high-quality products at competitive prices, ensuring customer satisfaction through excellent service and a seamless shopping experience. Our goal is to make online shopping accessible, enjoyable, and trustworthy for everyone.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-700 mb-6">
            Founded with a passion for innovation and customer-centric solutions, our e-commerce platform has grown from a small startup to a trusted destination for quality products. We believe in building long-term relationships with our customers through transparency, reliability, and continuous improvement.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Get in Touch</h3>
              <p className="text-gray-700 mb-2">Email: support@ecommerce-store.com</p>
              <p className="text-gray-700 mb-2">Phone: (555) 123-4567</p>
              <p className="text-gray-700">Address: 123 Commerce Street, City, State 12345</p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Business Hours</h3>
              <p className="text-gray-700 mb-2">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-700 mb-2">Saturday: 10:00 AM - 4:00 PM</p>
              <p className="text-gray-700">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
