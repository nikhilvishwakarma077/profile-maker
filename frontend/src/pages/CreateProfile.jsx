import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateProfile() {

  const navigate = useNavigate()
  const [images, setImages] = useState([])
  const [input, setInput] = useState({
    username: "",
    email: "",
    bio: "",
    location: "",
    role: "",
    followers: "",
    verified: true,
    following: "",
    posts: ""

  })

  const handleOnchangeInput = (e) => {
    const { name, value } = e.target

    setInput(prev => (
      { ...prev, [name]: value }
    ))

  }



  const formData = new FormData();
  formData.append("username", input.username);
  formData.append("email", input.email);
  formData.append("bio", input.bio);
  formData.append("location", input.location);
  formData.append("role", input.role);
  formData.append("verified", true);
  formData.append("followers", input.followers);
  formData.append("followings", input.following);
  formData.append("posts", input.posts);
  images.forEach(img => formData.append("images", img));


  const handleImageChange = (e) => {
    const files = Array.from(e.target.files)
    setImages(files)
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    // for (let [key, value] of formData.entries()) {
    //     console.log(key, value);
    // }

    try {
      const response = await axios.post("http://localhost:3000/api/user/create", formData
      )
      navigate('/profiles')

    } catch (error) {
      console.log("Error while sending formData", error);

    }

  };


  return (
    <div className="  from-[#0b1020] to-[#07060a] flex items-center justify-center px-6">
      <div className="w-full max-w-2xl bg-[#0f1116] border border-[#1b1b22] rounded-2xl shadow-2xl p-6">
        <h1 className="text-2xl font-semibold text-white mb-4">Create Profile</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Top: avatar + basic */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-40 flex flex-col items-center">
              <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-[#23232a] shadow-inner">
                <img
                  // src="https://cdn.com/user/john.jpg"
                  alt="avatar"  
                  className="w-full h-full object-cover"
                />
              </div>
              <label className="mt-3 text-sm text-gray-300">Avatar</label>
              <input
                type="file"
                name="images"
                required
                onChange={handleImageChange}
                multiple
                accept="image/*"
                className="mt-2 w-full text-xs text-gray-400 file:bg-[#16161a] file:text-gray-200 file:border-0 file:py-2 file:px-3 file:rounded-md"
              />
            </div>

            <div className="flex-1 grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Full name</label>
                <input
                  name="username"
                  value={input.username}
                  required
                  onChange={handleOnchangeInput}
                  className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">Email</label>
                <input
                  name="email"
                  value={input.email}
                  required
                  onChange={handleOnchangeInput}
                  type="email"
                  className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Location</label>
                  <input
                    name="location"
                    value={input.location}
                    onChange={handleOnchangeInput}
                    className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Role</label>
                  <select
                    name="role"
                    value={input.role}
                    onChange={handleOnchangeInput}
                    className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="user"   >user</option>
                    <option value="admin"  >admin</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Bio</label>
            <textarea
              name="bio"
              value={input.bio}
              onChange={handleOnchangeInput}
              rows="3"
              className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                value={input.verified}
                onChange={handleOnchangeInput}
                defaultChecked
                className="w-4 h-4 rounded-sm bg-[#0b0b0d] accent-blue-500"
              />
              <label className="text-sm text-gray-300">Verified account</label>
            </div>

            <div className="ml-auto text-sm text-gray-400">
              <div>Last Active: <span className="text-gray-200">2025-11-29T12:40:00Z</span></div>
              <div>Joined: <span className="text-gray-200">2024-05-22T10:00:00Z</span></div>
            </div>
          </div>

          <div className="bg-[#0c0c0f] border border-[#18181b] rounded-lg p-4 grid grid-cols-3 text-center">
            <div>
              <input type="text" className="text-lg font-semibold text-white text-center" placeholder="77M"
                onChange={handleOnchangeInput} value={input.followers} name="followers"
              />
              <div className="text-xs text-gray-400">Followers</div>
            </div>
            <div>
              <input type="text" className="text-lg font-semibold text-white text-center" placeholder="100"
                onChange={handleOnchangeInput} value={input.following} name="following"
              />
              <div className="text-xs text-gray-400">Following</div>
            </div>
            <div>
              <input type="text" className="text-lg font-semibold text-white text-center" placeholder="1K"
                onChange={handleOnchangeInput} value={input.posts} name="posts"
              />
              <div className="text-xs text-gray-400">Posts</div>
            </div>
          </div>


          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 text-sm font-medium transition"
            >
              Save Profile
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}
