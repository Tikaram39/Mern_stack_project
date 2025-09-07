// import bcrypt from "bcryptjs"

// const saltRounds = 10; // The cost factor, higher means more secure but slower

// export async function hash_password(plainPassword) {
//   try {
//     const hashed_password = await bcrypt.hash(plainPassword, saltRounds);
//     return hashed_password;
//   } catch (error) {
//     console.error('Error hashing password:', error);
//     throw error;
//   }
// }

// export async function compare_password(plainPassword, hashedPassword) {
//   try {
//     const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
//     return isMatch;
//   } catch (error) {
//     console.error('Error comparing passwords:', error);
//     throw error;
//   }
// }

import bcrypt from "bcryptjs"

// to hash password
export const hash_password = async(password) =>{
    const salt = await bcrypt.genSalt(10)
    return await bcrypt.hash(password,salt)

}


export const compare_password = async (password,hash)=>{

    return await bcrypt.compare(password,hash)

}
