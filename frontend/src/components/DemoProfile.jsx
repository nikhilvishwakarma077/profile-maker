// import { useState } from "react";
// import axios from "axios"
// import { useNavigate } from "react-router-dom";

// export default function DemoProfile() {
//   // const [avatar, setAvatar] = useState(null);
//   const navigate = useNavigate()
//   const [images, setImages] = useState([])

//   const formData = new FormData();
//   formData.append("username", "Alice");
//   formData.append("email", "Alice@example.com");
//   formData.append("bio", "Web Design");
//   formData.append("location", "USA");
//   formData.append("role", "user");
//   formData.append("verified", true);
//   // formData.append("avatar", avatar);
//   images.forEach(img => formData.append("images", img));


//   const handleImageChange = (e) => {
//     const files = Array.from(e.target.files)
//     setImages(files)
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.post("http://localhost:3000/api/user/create", formData

//       )
//       console.log(response.data);
//       navigate('/profile')

//     } catch (error) {
//       console.log("Error while sending formData", error);

//     }

//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input type="file" accept="image/*" multiple name="images" onChange={handleImageChange}
//         className="border p-2"
//       />
//       <button type="submit">Create Profile</button>
//     </form>
//   );
// }
