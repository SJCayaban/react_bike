import React from "react";

const Bikes = () => {
  const bikes = [
    {
      id: 1,
      name: "Mountain Bike",
      image:
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Road Bike",
      image:
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Electric Bike",
      image:
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80",
    },
  ];
  return (
    <>
      <section className="w-full py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-black text-center mb-10">
            Our Bikes
          </h2>

          {/* Responsive Grid for the cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bikes.map((bike) => (
              <div
                key={bike.id}
                className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex flex-col"
              >
                {/* Card Image */}
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-56 object-cover"
                />

                {/* Card Text Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 text-lg">
                    {bike.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Bikes;
