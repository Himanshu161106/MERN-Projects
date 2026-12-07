import mongoose from "mongoose"
import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

const { model, Schema } = mongoose;

const userSchema = new Schema({
    user_email: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false // Excludes the password from query results by default
    },
},
    { versionKey: false }
);


// 1. Hash password before saving
userSchema.pre('save', async function () {
    // Only hash if the password is new or has been modified
    if (!this.isModified('password')) {
        console.log("Password is already hashed");
        return;
    };

    this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
});

// Instance method to compare plain-text password with stored hash
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = model('user', userSchema);

export default User;