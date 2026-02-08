const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');

const inMemoryLeads = [];

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, serviceType } = req.body;
    
    if (!name || !email || !phone || !serviceType) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (req.useInMemory) {
      const lead = {
        _id: Date.now().toString(),
        name,
        email,
        phone,
        serviceType,
        createdAt: new Date()
      };
      inMemoryLeads.push(lead);
      return res.status(201).json({ message: 'Lead created successfully', lead });
    }

    const lead = new Lead({
      name,
      email,
      phone,
      serviceType
    });

    await lead.save();
    res.status(201).json({ message: 'Lead created successfully', lead });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { serviceType } = req.query;
    
    if (req.useInMemory) {
      let leads = [...inMemoryLeads];
      if (serviceType) {
        leads = leads.filter(lead => lead.serviceType === serviceType);
      }
      leads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(leads);
    }

    let filter = {};
    if (serviceType) {
      filter.serviceType = serviceType;
    }

    const leads = await Lead.find(filter).sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
