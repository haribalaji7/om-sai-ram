import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  { id: 1, name: 'Karthikeyan Ramasamy', role: 'CEO', company: 'ChennaiTech Solutions', city: 'Chennai', text: 'Buddy completely transformed our digital presence. Our client acquisition jumped 3x within 60 days of launching the new platform. Absolutely world-class team.', rating: 5, industry: 'Technology' },
  { id: 2, name: 'Rohan Mehta', role: 'Founder', company: 'MumbaiByte Labs', city: 'Mumbai', text: 'From concept to delivery, Buddy was exceptional. They built our fintech product with a precision I have never seen before. Our investors were blown away by the UI.', rating: 5, industry: 'FinTech' },
  { id: 3, name: 'Murugan Pillai', role: 'Managing Director', company: 'Madurai Exports Ltd', city: 'Madurai', text: 'We needed a platform that could handle global buyers. Buddy delivered a stunning, fast, and reliable export portal. Our international orders doubled in 3 months.', rating: 5, industry: 'Export' },
  { id: 4, name: 'Sneha Kulkarni', role: 'CTO', company: 'Pune DataSync', city: 'Pune', text: 'The engineering quality and UI design from Buddy is simply unmatched. Our SaaS dashboard now has a 98% retention rate among enterprise clients. They are gold.', rating: 5, industry: 'SaaS' },
  { id: 5, name: 'Senthil Kumar', role: 'Founder', company: 'TN Finserv Capital', city: 'Coimbatore', text: 'Buddy built our entire lending platform from scratch. Regulatory compliance, beautiful UI, and blazing speed. Our loan approval times went from days to minutes.', rating: 5, industry: 'FinTech' },
  { id: 6, name: 'Arjun Sharma', role: 'Director', company: 'Delhi AgriConnect', city: 'New Delhi', text: 'Our agri-commerce website by Buddy helped us reach urban buyers across India directly. Revenue from direct sales went up 250% in the first quarter. Phenomenal results.', rating: 5, industry: 'AgriTech' },
  { id: 7, name: 'Rajesh Chandran', role: 'CEO', company: 'Salem Steel Mart', city: 'Salem', text: 'Buddy built us a B2B steel trading portal that actually works. The mobile app for our field sales team alone saved us ₹15 lakhs a month in operational costs.', rating: 5, industry: 'Manufacturing' },
  { id: 8, name: 'Preethi Nair', role: 'Head of Product', company: 'Bengaluru SoftHive', city: 'Bengaluru', text: 'Working with Buddy felt like having an in-house world-class product team. The project management portal they built is clean, fast, and our clients absolutely love it.', rating: 5, industry: 'Software' },
  { id: 9, name: 'Arun Balasubramanian', role: 'Founder', company: 'Erode Textiles Online', city: 'Erode', text: 'Our garment export business now runs a beautiful ecommerce storefront by Buddy. International buyers from UAE and UK discovered us through our new digital presence.', rating: 5, industry: 'E-Commerce' },
  { id: 10, name: 'Vikram Rathore', role: 'Managing Director', company: 'Jaipur Jewels Digital', city: 'Jaipur', text: 'Buddy redesigned our entire jewellery marketplace. The new website is stunning and our online orders have tripled in just two months. Highly recommended team.', rating: 5, industry: 'Jewellery' },
  { id: 11, name: 'Vijay Narayanan', role: 'CEO', company: 'Namma Chennai Realty', city: 'Chennai', text: 'Property listings, virtual tours, and EMI calculators — Buddy built everything in record time. Lead conversions from our website increased by 180%. Outstanding result.', rating: 5, industry: 'Real Estate' },
  { id: 12, name: 'Meghna Agarwal', role: 'Director', company: 'Kolkata HealthBridge', city: 'Kolkata', text: 'Buddy created a perfect doctor appointment and medical records platform for our clinic network. Patient satisfaction scores improved by 45% after the digital launch.', rating: 5, industry: 'HealthTech' },
  { id: 13, name: 'Dinesh Murugesan', role: 'Founder', company: 'Vellore EduSpark', city: 'Vellore', text: 'Our edtech startup needed a fast, beautiful product. Buddy delivered an LMS platform that now serves 12,000 students with zero downtime. Incredible engineering.', rating: 5, industry: 'EdTech' },
  { id: 14, name: 'Aarthi Ramachandran', role: 'Marketing Director', company: 'Chidambaram Tours & Travels', city: 'Chidambaram', text: 'Tourism bookings were all phone-based before Buddy. Now 70% of our temple tour bookings are online. The UX is so simple even our elderly clients love it.', rating: 5, industry: 'Travel' },
  { id: 15, name: 'Anand Krishnaswamy', role: 'CTO', company: 'Hyderabad CloudBase', city: 'Hyderabad', text: 'We are a tech company ourselves, so our standards were sky-high. Buddy exceeded every one of them. The architecture is scalable, the design is premium. Remarkable.', rating: 5, industry: 'Cloud Tech' },
  { id: 16, name: 'Meenakshi Palaniswami', role: 'CEO', company: 'Madurai Health Hub', city: 'Madurai', text: 'Patient appointment booking, doctor availability, and digital prescriptions — all in one elegant app by Buddy. Our hospital footfall from digital channels doubled.', rating: 5, industry: 'HealthTech' },
  { id: 17, name: 'Bharath Kumaran', role: 'Founder', company: 'Chennai Logistics Pro', city: 'Chennai', text: 'Real-time shipment tracking, driver management, and client dashboards — Buddy built our entire logistics tech stack beautifully. Operationally we are a different company now.', rating: 5, industry: 'Logistics' },
  { id: 18, name: 'Kavya Reddy', role: 'Product Manager', company: 'Vizag PortalHub', city: 'Visakhapatnam', text: 'Selling handloom products online needed a premium, trust-inspiring website. Buddy delivered exactly that. Our average order value went up 40% because of the design quality.', rating: 5, industry: 'Retail' },
  { id: 19, name: 'Balachandran Iyer', role: 'Managing Director', company: 'Thanjavur Arts & Crafts', city: 'Thanjavur', text: 'Buddy helped us take our 100-year-old family craft business online. The website honours our heritage while feeling completely modern. Global orders now come in regularly.', rating: 5, industry: 'Handicrafts' },
  { id: 20, name: 'Ritu Singhania', role: 'CEO', company: 'Ahmedabad StyleMart', city: 'Ahmedabad', text: 'As a fashion brand, we are very particular about design. Buddy surpassed every expectation. Their design language is contemporary, clean, and powerfully on-brand.', rating: 5, industry: 'Fashion' },
  { id: 21, name: 'Gokul Pandian', role: 'Founder', company: 'Trichy StartupHub', city: 'Tiruchirappalli', text: 'Our co-working and incubation platform was built by Buddy. They understood startup culture and delivered a product our members call the best in South India.', rating: 5, industry: 'Startup Ecosystem' },
  { id: 22, name: 'Pooja Bhardwaj', role: 'Director', company: 'Chandigarh TechNest', city: 'Chandigarh', text: 'Buddy turned our offline IT services business into a thriving digital brand. Enquiries from Tier-1 cities now come in daily. Total game changer for our growth.', rating: 5, industry: 'IT Services' },
  { id: 23, name: 'Praveen Selvam', role: 'CTO', company: 'Coimbatore AgriSmart', city: 'Coimbatore', text: 'IoT sensor dashboards for irrigation, crop monitoring, and farmer advisory — Buddy made complex data beautiful and actionable. Farmers love the simplicity of the app.', rating: 5, industry: 'AgriTech' },
  { id: 24, name: 'Nikhil Goswami', role: 'CEO', company: 'Guwahati NorthEast Trade', city: 'Guwahati', text: 'Buddy built us a trade and logistics platform connecting North-East India to the rest of the country. It is now used by over 200 businesses. Exceptional quality.', rating: 5, industry: 'Logistics' },
  { id: 25, name: 'Suresh Narayanan', role: 'Founder', company: 'TN EduSpark Academy', city: 'Coimbatore', text: 'Buddy built our online coaching platform for competitive exams. 8,000 students enrolled in the first month. The user experience is so good, dropout rates are near zero.', rating: 5, industry: 'EdTech' },
  { id: 26, name: 'Divya Chandrasekaran', role: 'Marketing Lead', company: 'Karur Textile Hub', city: 'Karur', text: 'Our B2B textile directory and trading platform by Buddy is now the go-to for buyers across South Asia. Brand trust and query volume have increased tremendously.', rating: 5, industry: 'Textile Trade' },
  { id: 27, name: 'Muthukumar Pillai', role: 'Managing Director', company: 'Nagercoil Fisheries Export', city: 'Nagercoil', text: 'We export to 14 countries and needed a professional digital face. Buddy gave us exactly that — a stunning export website that has landed us 3 new international contracts.', rating: 5, industry: 'Fisheries' },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isAutoPlaying) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, [isAutoPlaying]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-bg-orb" />
      <div className="testimonials-bg-orb-2" />

      <div style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-label" style={{ color: 'rgba(59,130,246,0.9)' }}
          >
            Client Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title" style={{ color: '#fff' }}
          >
            Voices That <span className="gradient-text">Trust Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle font-space"
            style={{ color: 'rgba(244,239,233,0.45)' }}
          >
            Clients across the world. One commitment to excellence.
          </motion.p>
        </div>

        {/* Main Card */}
        <div className="testi-card-outer">
          <div className="testi-main-card">
            {/* Decorative quote */}
            <span className="testi-quote-bg">"</span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                {/* Stars + industry badge */}
                <div className="testi-top-row">
                  <div className="testi-stars">
                    {[...Array(current.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star" />
                    ))}
                  </div>
                  <span className="testi-industry-badge font-space">
                    {current.industry}
                  </span>
                </div>

                {/* Quote text */}
                <p className="testi-text">"{current.text}"</p>

                {/* Author */}
                <div className="testi-author-row">
                  <div className="testi-avatar">
                    {current.name[0]}
                  </div>
                  <div className="testi-author-info">
                    <h4 className="testi-author-name">{current.name}</h4>
                    <span className="testi-author-role font-space">
                      {current.role} · {current.company}
                    </span>
                  </div>
                  <div className="testi-location font-space">
                    <i className="fas fa-location-dot" />
                    {current.city}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider controls */}
          <div className="testi-controls">
            <button className="testi-ctrl-btn" onClick={handlePrev} aria-label="Previous Testimonial">
              <i className="fas fa-chevron-left" />
            </button>
            <div className="testi-progress-line">
              <div 
                className="testi-progress-line-fill" 
                style={{ 
                  width: `${100 / testimonials.length}%`, 
                  transform: `translateX(${activeIndex * 100}%)`,
                }} 
              />
            </div>
            <button className="testi-ctrl-btn" onClick={handleNext} aria-label="Next Testimonial">
              <i className="fas fa-chevron-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
