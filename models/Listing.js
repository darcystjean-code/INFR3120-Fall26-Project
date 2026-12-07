
const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema(
  {
    serviceName: {
      type: String,
      // Placeholder text in box
      required: [true, 'Service provider'],
    
      trim: true
    },
    category: {
      type: String,
      // Placeholder text in box
      required: [true, 'Category is required'],
       
      enum: [
        'Hardware Repair',
        'Network & Wi-Fi',
        'Cybersecurity Audit',
        'OS & Malware/Virus Removal',
        'Cloud & DevOps',
        'General IT Support'
      ]
    },
    providerName: {
      type: String,
      // Placeholder text in box
      required: [true, 'Provider'],
      trim: true
    },
    location: {
      type: String,
      // Placeholder text in box
      required: [true, 'Location'],
      trim: true
    },
    hourlyRate: {
      type: Number,
      // Placeholder text in box
      required: [true, 'Hourly rate'],
      min: 0
    },
    contactEmail: {
      type: String,
      // Placeholder text in box
      required: [true, 'Contact email'],
      trim: true
    },
    availability: {
      type: String,
      enum: ['Available', 'Limited', 'Booked'],
      default: 'Available'
    },
    description: {
      type: String,
      // Placeholder text in box
      required: [true, 'Service description'],
      trim: true
    }
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true
  }
);

module.exports = mongoose.model('Listing', listingSchema);