import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 relative">
          <div className="max-w-3xl">
            <Image
              src="/logo.svg"
              alt="Arito Group"
              width={100}
              height={100}
              className="w-20 h-20 sm:w-24 sm:h-24 invert mb-8 animate-fade-in"
            />
            <p className="text-sm font-medium tracking-widest uppercase text-gray-400 mb-4 animate-fade-in">
              Trusted Since 3 Decades
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in-up">
              India&apos;s Trusted Source for{" "}
              <span className="text-[var(--accent)]">Wood Panel Products</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl animate-fade-in-up animate-delay-100">
              We supply a meticulously curated range of MDF, Plywood, Hardboard,
              Laminates, Veneers, WPC/PVC, Softboard and allied materials to
              clients across India through our channel partners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-200">
              <Link
                href="/#products"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                Explore Products
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-gray-600 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors text-sm"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gray-900">50+</p>
              <p className="text-sm text-gray-500 mt-1">Years of Experience</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gray-900">11+</p>
              <p className="text-sm text-gray-500 mt-1">Product Categories</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-500 mt-1">Offices Across India</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gray-900">ALL</p>
              <p className="text-sm text-gray-500 mt-1">India Supply Network</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium tracking-widest uppercase text-gray-400 mb-3">
              About Arito
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              A Partner in Quality
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              For over 3 decades, Arito has been the industry&apos;s trusted
              source for finest wood panel products. We supply a meticulously
              curated range of MDF, plywood, fingerjoint rubberwood, hardboard,
              veneers, WPC/PVC, softboard and allied materials to clients
              across India.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our reputation is not built on promises, but on three decades of
              proven reliability, deep product expertise, and a logistics network
              that delivers. We provide the foundational materials that enable
              our clients to build with confidence. Arito is not just a
              supplier&nbsp;&mdash; we are a partner in quality.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium tracking-widest uppercase text-gray-400 mb-3">
              What We Supply
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Product Range
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              A comprehensive range of wood panel products to meet every
              requirement in construction, furniture, and interior design.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gray-800 transition-colors">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d={product.icon}
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {product.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-900 mt-4 group-hover:gap-2 transition-all">
                  Learn more
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Arito Section */}
      <section id="why-us" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium tracking-widest uppercase text-gray-400 mb-3">
              The Arito Advantage
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Why Choose Arito
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-8 h-8 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                3 Decades of Trust
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Over 30 years of proven reliability in the wood panel industry.
                Our reputation is built on consistent quality and dependable
                service across thousands of orders.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-8 h-8 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Deep Product Expertise
              </h3>
              <p className="text-gray-500 leading-relaxed">
                We don&apos;t just supply materials &mdash; we understand them.
                Our team helps you choose the right product for your specific
                application, grade, and budget requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-8 h-8 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                ALL India Network
              </h3>
              <p className="text-gray-500 leading-relaxed">
                With offices in Jaipur, Kolkata, and Mumbai, our logistics
                network ensures timely delivery to every corner of India. No
                matter where you are, we deliver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium tracking-widest uppercase text-gray-400 mb-3">
              Get in Touch
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Ready to source quality wood panel products? Reach out to us for
              enquiries, quotes, or product consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Phone */}
            <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
              <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-7 h-7 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-3">Phone</h3>
              <a
                href="tel:+919829213946"
                className="block text-gray-600 hover:text-gray-900 transition-colors"
              >
                +91 98292 13946
              </a>
              <a
                href="tel:+919820151063"
                className="block text-gray-600 hover:text-gray-900 transition-colors mt-1"
              >
                +91 98201 51063
              </a>
            </div>

            {/* Email */}
            <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
              <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-7 h-7 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-3">Email</h3>
              <a
                href="mailto:info@aritogroup.com"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                info@aritogroup.com
              </a>
            </div>

            {/* Offices */}
            <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
              <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-5">
                <svg
                  className="w-7 h-7 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-3">Offices</h3>
              <p className="text-gray-600">Jaipur</p>
              <p className="text-gray-600">Kolkata</p>
              <p className="text-gray-600">Mumbai</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Source Quality Materials?
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Whether you need MDF for furniture, plywood for construction, or
            laminates for interiors &mdash; we have the right product at the
            right price.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919829213946"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-sm"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Call Now
            </a>
            <a
              href="mailto:info@aritogroup.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-gray-600 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors text-sm"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Send Email
            </a>
          </div>
        </div>
      </section>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Arito Group",
            url: "https://www.aritogroup.com",
            logo: "https://www.aritogroup.com/logo.png",
            description:
              "For over 3 decades, Arito has been India's trusted supplier of MDF, Plywood, Hardboard, Laminates, Veneers, WPC/PVC boards and allied wood panel materials.",
            telephone: ["+919829213946", "+919820151063"],
            email: "info@aritogroup.com",
            address: [
              {
                "@type": "PostalAddress",
                addressLocality: "Jaipur",
                addressRegion: "Rajasthan",
                addressCountry: "IN",
              },
              {
                "@type": "PostalAddress",
                addressLocality: "Kolkata",
                addressRegion: "West Bengal",
                addressCountry: "IN",
              },
              {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
            ],
            areaServed: {
              "@type": "Country",
              name: "India",
            },
            foundingDate: "1993",
          }),
        }}
      />
    </>
  );
}
