const mongoose = require('mongoose');
const Schema = mongoose.Schema

const systemMessageSchema = new Schema({
  botName: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  tense: {
    type: String,
    required: false
  },
  perspective: {
    type: String,
    required: false
  },
  style: {
    type: String,
    required: true,
  },
  worldbuilding: {
    type: String,
    required: false
  },
  plot: {
    type: String,
    required: false
  },
  traits: { 
    type: String,
    required: false
  },
  characters: [
    {
        character: { type: String, required: false },
        id: { type: Number, required: false }, 
    },
  ],
  avatar: { 
    type: String,
    required: false
  }
},{collection : 'systemMessages', timestamps:true});

module.exports = mongoose.model('SystemMessage', systemMessageSchema);