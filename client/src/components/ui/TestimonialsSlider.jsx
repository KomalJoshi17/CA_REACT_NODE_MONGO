import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "City Waste Management Dept.",
    text: "This platform helped us coordinate pickups from over 50 neighborhoods with real-time availability.",
    role: "Municipal Partner"
  },
  {
    name: "GreenLoop Recycling",
    text: "We doubled our e-waste intake while reducing no-show pickups via smart scheduling.",
    role: "Certified Recycler"
  },
  {
    name: "Ananya Rao",
    text: "Scheduling a pickup from home took less than a minute. I can finally recycle my old electronics easily.",
    role: "Resident"
  }
];

export const TestimonialsSlider = () => {
  return (
    <section className="section-py bg-slate-950">
      <div className="container-xl">
        <h2 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>
          Trusted by cities, recyclers & citizens
        </h2>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3500 }}
          pagination={{ clickable: true }}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <div
                className="card"
                style={{
                  padding: "1rem",
                  minHeight: 180,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}
              >
                <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
                  “{t.text}”
                </p>
                <div style={{ marginTop: "0.7rem" }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "0.95rem"
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--muted)"
                    }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
