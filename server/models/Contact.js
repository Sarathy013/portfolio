import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    maxlength: [200, 'Subject cannot exceed 200 characters'],
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [5000, 'Message cannot exceed 5000 characters'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

contactSchema.index({ createdAt: -1 });
contactSchema.index({ email: 1 });

const RealContact = mongoose.model('Contact', contactSchema);

const mockContacts = [];
const MockContact = {
  create: async (data) => {
    const newContact = {
      _id: Math.random().toString(36).substr(2, 9),
      ...data,
      createdAt: new Date(),
    };
    mockContacts.push(newContact);
    return newContact;
  },
  find: (query) => {
    let filtered = [...mockContacts];
    if (query && query.$or) {
      const searchTerms = query.$or.map(term => {
        const key = Object.keys(term)[0];
        const queryVal = term[key];
        return { key, regex: queryVal && queryVal.$regex ? queryVal.$regex : '' };
      });
      filtered = filtered.filter(item => {
        return searchTerms.some(({ key, regex }) => {
          const pattern = new RegExp(regex, 'i');
          return pattern.test(item[key] || '');
        });
      });
    }
    
    const chain = {
      sort: (sortObj) => chain,
      limit: (limitNum) => {
        filtered = filtered.slice(0, limitNum);
        return chain;
      },
      skip: (skipNum) => {
        filtered = filtered.slice(skipNum);
        return chain;
      },
      then: (onfulfilled) => {
        if (onfulfilled) {
          return Promise.resolve(filtered).then(onfulfilled);
        }
        return Promise.resolve(filtered);
      },
    };
    return chain;
  },
  countDocuments: async (query) => {
    return mockContacts.length;
  },
  findByIdAndDelete: async (id) => {
    const index = mockContacts.findIndex(item => item._id === id);
    if (index !== -1) {
      const deleted = mockContacts.splice(index, 1);
      return deleted[0];
    }
    return null;
  }
};

// Return a Proxy that dynamically delegates to MockContact or RealContact
const Contact = new Proxy({}, {
  get(target, prop) {
    if (process.env.USE_MOCK_DB === 'true') {
      return MockContact[prop];
    }
    return RealContact[prop];
  }
});

export default Contact;
