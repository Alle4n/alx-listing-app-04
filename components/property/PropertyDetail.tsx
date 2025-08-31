import React from "react";
import { Property } from "@/interfaces";


interface PropertyDetailProps {
  property: Property;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property }) => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <img
        src={property.imageUrl}
        alt={property.title}
        className="w-full h-64 object-cover rounded-md mb-4"
      />
      <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
      <p className="text-gray-600 mb-4">{property.location}</p>
      <p className="text-gray-800 mb-4">{property.description}</p>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="font-semibold">{property.bedrooms}</p>
          <p className="text-gray-500">Bedrooms</p>
        </div>
        <div>
          <p className="font-semibold">{property.bathrooms}</p>
          <p className="text-gray-500">Bathrooms</p>
        </div>
        <div>
          <p className="font-semibold">{property.guests}</p>
          <p className="text-gray-500">Guests</p>
        </div>
      </div>

      <p className="text-xl font-bold mb-4">${property.price} / night</p>

      <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Book Now
      </button>
    </div>
  );
};

export default PropertyDetail;
