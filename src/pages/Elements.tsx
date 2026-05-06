import { useState } from "react";
import "../styles/elements.css";

export default function Elements() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeTab, setActiveTab] = useState(0);
  const [expandedAccordion, setExpandedAccordion] = useState<number | null>(0);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const carouselItems = [
    { id: 1, title: "Sunny Day", color: "bg-yellow-400" },
    { id: 2, title: "Cloudy Sky", color: "bg-gray-400" },
    { id: 3, title: "Rainy Weather", color: "bg-blue-400" },
  ];

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const prevSlide = () => {
    setCarouselIndex(
      (prev) => (prev - 1 + carouselItems.length) % carouselItems.length,
    );
  };

  const goToSlide = (index: number) => {
    setCarouselIndex(index);
  };

  return (
    <div data-theme={theme} className="elements-page min-h-screen! p-8!">
      {/* Header with Theme Toggle */}
      <div className="mb-12!">
        <h1 className="text-4xl! font-bold! mb-4!">UI Components & Elements</h1>
        <button onClick={toggleTheme} className="btn btn-primary">
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>

      <div className="space-y-16! max-w-6xl!">
        {/* ===== INPUTS ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Inputs</h2>
          <div className="grid grid-cols-1! md:grid-cols-2! gap-6!">
            <div className="space-y-3!">
              <label
                htmlFor="input-text"
                className="block! text-sm! font-medium!"
              >
                Text Input
              </label>
              <input
                id="input-text"
                type="text"
                placeholder="Enter text..."
                className="input"
              />
            </div>
            <div className="space-y-3!">
              <label
                htmlFor="input-email"
                className="block! text-sm! font-medium!"
              >
                Email Input
              </label>
              <input
                id="input-email"
                type="email"
                placeholder="your@email.com"
                className="input"
              />
            </div>
            <div className="space-y-3!">
              <label
                htmlFor="input-number"
                className="block! text-sm! font-medium!"
              >
                Number Input
              </label>
              <input
                id="input-number"
                type="number"
                placeholder="0"
                className="input"
              />
            </div>
            <div className="space-y-3!">
              <label
                htmlFor="input-search"
                className="block! text-sm! font-medium!"
              >
                Search Input
              </label>
              <input
                id="input-search"
                type="search"
                placeholder="Search..."
                className="input"
              />
            </div>
            <div className="space-y-3!">
              <label
                htmlFor="input-disabled"
                className="block! text-sm! font-medium!"
              >
                Disabled Input
              </label>
              <input
                id="input-disabled"
                type="text"
                placeholder="Disabled..."
                disabled
                className="input opacity-50! cursor-not-allowed!"
              />
            </div>
            <div className="space-y-3!">
              <label
                htmlFor="input-lg"
                className="block! text-sm! font-medium!"
              >
                Large Input
              </label>
              <input
                id="input-lg"
                type="text"
                placeholder="Large input..."
                className="input input-lg"
              />
            </div>
          </div>
        </section>

        {/* ===== BUTTONS ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Buttons</h2>
          <div className="space-y-6!">
            {/* Button Variants */}
            <div className="grid grid-cols-1! md:grid-cols-2! gap-4!">
              <button className="btn btn-primary">Primary Button</button>
              <button className="btn btn-secondary">Secondary Button</button>
              <button className="btn btn-accent">Accent Button</button>
              <button className="btn btn-ghost">Ghost Button</button>
              <button className="btn btn-primary btn-sm">Small</button>
              <button className="btn btn-primary btn-lg">Large</button>
              <button className="btn btn-primary btn-full">Full Width</button>
              <button className="btn btn-primary" disabled>
                Disabled
              </button>
            </div>
          </div>
        </section>

        {/* ===== CARDS ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Cards</h2>
          <div className="grid grid-cols-1! md:grid-cols-2! gap-6!">
            {/* Basic Card */}
            <div className="card">
              <h3 className="text-xl! font-semibold! mb-2!">Basic Card</h3>
              <p className="text-gray-600! dark:text-gray-400!">
                This is a basic card with standard padding and shadow.
              </p>
            </div>

            {/* Compact Card */}
            <div className="card card-compact">
              <h3 className="text-lg! font-semibold! mb-1!">Compact Card</h3>
              <p className="text-sm! text-gray-600! dark:text-gray-400!">
                Reduced padding for compact layouts.
              </p>
            </div>

            {/* Spacious Card */}
            <div className="card card-spacious">
              <h3 className="text-xl! font-semibold! mb-3!">Spacious Card</h3>
              <p className="text-gray-600! dark:text-gray-400! mb-4!">
                Extra padding for breathing room.
              </p>
              <button className="btn btn-primary btn-sm">Action</button>
            </div>

            {/* Weather Card */}
            <div className="card card-weather">
              <h3 className="text-xl! font-semibold! mb-2!">Weather Card</h3>
              <p className="text-white! opacity-90! mb-4!">
                Sunny with gradients - Perfect for weather display!
              </p>
              <div className="text-3xl! font-bold!">28°C</div>
            </div>
          </div>
        </section>

        {/* ===== GLASS EFFECT ===== */}
        <section className="glass-section">
          <h2 className="text-3xl! font-bold! mb-6!">Glass Effect</h2>
          <div className="glass mb-4!">
            <h3 className="text-xl! font-semibold! mb-4!">Glassmorphism</h3>
            <p className="text-gray-600! dark:text-gray-400!">
              Modern glass effect with backdrop blur and transparency.
            </p>
          </div>
        </section>

        {/* ===== LINKS ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Links</h2>
          <div className="space-y-4!">
            <div>
              <a
                href="#"
                className="text-blue-600! dark:text-blue-400! hover:underline!"
              >
                Standard Link
              </a>
            </div>
            <div>
              <a
                href="#"
                className="text-blue-600! dark:text-blue-400! hover:underline! font-semibold!"
              >
                Bold Link
              </a>
            </div>
            <div>
              <a href="#" className="btn btn-ghost">
                Link as Button
              </a>
            </div>
          </div>
        </section>

        {/* ===== LOADING ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Loading States</h2>
          <div className="grid grid-cols-1! md:grid-cols-2! gap-6!">
            {/* Spinner */}
            <div className="center">
              <div className="spinner"></div>
            </div>

            {/* Pulsing */}
            <div className="card loading">
              <p>Loading content...</p>
            </div>

            {/* Loading Button */}
            <button className="btn btn-primary" disabled>
              <span className="spinner-sm mr-2!"></span>
              Loading...
            </button>

            {/* Shimmer */}
            <div className="shimmer h-20! rounded-lg!"></div>
          </div>
        </section>

        {/* ===== SKELETON ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Skeleton Loaders</h2>
          <div className="space-y-4!">
            {/* Skeleton Card */}
            <div className="card mb-4!">
              <div className="skeleton h-6! w-40! mb-3!"></div>
              <div className="skeleton h-4! w-full! mb-2!"></div>
              <div className="skeleton h-4! w-5/6!"></div>
            </div>

            {/* Skeleton Grid */}
            <div className="grid grid-cols-1! md:grid-cols-3! gap-4!">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="card">
                  <div className="skeleton h-32! w-full! mb-3!"></div>
                  <div className="skeleton h-6! w-32! mb-2!"></div>
                  <div className="skeleton h-4! w-full!"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ALERTS ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Alerts</h2>
          <div className="space-y-4!">
            {/* Success Alert */}
            <div className="alert alert-success">
              <span className="mr-3!">✓</span>
              <span>Success! Your action was completed.</span>
            </div>

            {/* Error Alert */}
            <div className="alert alert-error">
              <span className="mr-3!">✕</span>
              <span>Error! Something went wrong.</span>
            </div>

            {/* Warning Alert */}
            <div className="alert alert-warning">
              <span className="mr-3!">⚠</span>
              <span>Warning! Please review this carefully.</span>
            </div>

            {/* Info Alert */}
            <div className="alert alert-info">
              <span className="mr-3!">ℹ</span>
              <span>Info: This is informational content.</span>
            </div>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Stats</h2>
          <div className="grid grid-cols-1! md:grid-cols-2! lg:grid-cols-4! gap-4!">
            {[
              { label: "Temperature", value: "24°C" },
              { label: "Humidity", value: "65%" },
              { label: "Wind Speed", value: "12 km/h" },
              { label: "Pressure", value: "1013 mb" },
            ].map((stat, i) => (
              <div key={i} className="stat-box">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== CAROUSEL ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Carousel</h2>
          <div className="carousel-container">
            <button
              onClick={prevSlide}
              className="carousel-control carousel-prev"
              aria-label="Previous"
            >
              ‹
            </button>

            <div className="carousel-content">
              {carouselItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`carousel-item ${
                    index === carouselIndex ? "active" : ""
                  } ${item.color}`}
                >
                  <div className="center-col! h-full!">
                    <h3 className="text-2xl! font-bold! text-gray-900! dark:text-white!">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="carousel-control carousel-next"
              aria-label="Next"
            >
              ›
            </button>

            {/* Carousel Indicators */}
            <div className="carousel-indicators">
              {carouselItems.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === carouselIndex ? "active" : ""}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===== ACCORDION (COLLAPSE) ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Accordion (Collapse)</h2>
          <div className="space-y-2!">
            {[
              {
                title: "What is weather forecasting?",
                content:
                  "Weather forecasting is the application of science and technology to predict the state of the atmosphere for a given location.",
              },
              {
                title: "How accurate are weather predictions?",
                content:
                  "Modern forecasts are accurate up to 7-10 days. Accuracy decreases as the prediction extends further into the future.",
              },
              {
                title: "What causes weather patterns?",
                content:
                  "Weather is driven by solar energy, atmospheric circulation, ocean currents, and various other factors.",
              },
            ].map((item, index) => (
              <div key={index} className="accordion-item">
                <button
                  className="accordion-header"
                  onClick={() =>
                    setExpandedAccordion(
                      expandedAccordion === index ? null : index,
                    )
                  }
                  aria-expanded={expandedAccordion === index}
                >
                  <span>{item.title}</span>
                  <span
                    className={`accordion-icon ${expandedAccordion === index ? "open" : ""}`}
                  >
                    ⋮
                  </span>
                </button>
                {expandedAccordion === index && (
                  <div className="accordion-content">
                    <p>{item.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===== TABS ACCORDION ===== */}
        <section>
          <h2 className="text-3xl! font-bold! mb-6!">Accordion with Tabs</h2>
          <div className="tabs-container">
            <div className="tabs-header">
              {["Overview", "Details", "Settings", "About"].map(
                (tab, index) => (
                  <button
                    key={index}
                    className={`tab-button ${activeTab === index ? "active" : ""}`}
                    onClick={() => setActiveTab(index)}
                  >
                    {tab}
                  </button>
                ),
              )}
            </div>

            <div className="tabs-content">
              {activeTab === 0 && (
                <div className="tab-pane">
                  <h3 className="text-xl! font-semibold! mb-3!">Overview</h3>
                  <p>
                    This is the overview tab. It provides a general summary of
                    the content and key information about the current section.
                  </p>
                </div>
              )}
              {activeTab === 1 && (
                <div className="tab-pane">
                  <h3 className="text-xl! font-semibold! mb-3!">Details</h3>
                  <p>
                    Detailed information is displayed here. You can provide more
                    granular data and in-depth explanations in this tab.
                  </p>
                </div>
              )}
              {activeTab === 2 && (
                <div className="tab-pane">
                  <h3 className="text-xl! font-semibold! mb-3!">Settings</h3>
                  <p>
                    Configuration options and preferences can be managed here.
                    Users can customize their experience with various settings.
                  </p>
                </div>
              )}
              {activeTab === 3 && (
                <div className="tab-pane">
                  <h3 className="text-xl! font-semibold! mb-3!">About</h3>
                  <p>
                    Information about this application, version history, and
                    other relevant details are provided in this section.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
