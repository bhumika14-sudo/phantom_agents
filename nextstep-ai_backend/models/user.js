const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters']
    },
    profile: {
        bio: { type: String, maxlength: 500 },
        phone: { type: String },
        location: { type: String },
        university: { type: String },
        graduationYear: { type: Number },
        profilePicture: { type: String }
    },
    skills: [{
        name: { type: String, required: true },
        level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
        verified: { type: Boolean, default: false }
    }],
    interests: [{ type: String }],
    personality: {
        type: { type: String },
        traits: [{ type: String }],
        strengths: [{ type: String }]
    },
    appliedInternships: [{
        internshipId: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship' },
        appliedAt: { type: Date, default: Date.now },
        status: { type: String, enum: ['Applied', 'Shortlisted', 'Rejected', 'Accepted'], default: 'Applied' }
    }],
    savedInternships: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Internship'
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    lastLogin: {
        type: Date
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
    const userObject = this.toObject();
    delete userObject.password;
    return userObject;
};

module.exports = mongoose.model('User', userSchema);