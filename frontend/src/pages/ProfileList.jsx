import axios from 'axios'
import React, { useEffect, useState } from 'react'


const ProfileList = () => {


    const [users, setUsers] = useState([])

    const fetchUsers = async () => {

        const response = await axios.get("http://localhost:3000/api/user")
        setUsers(response.data.data)
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    const deleteUserById = async (id) => {

        try {
            const response = await axios.delete(`http://localhost:3000/api/user/${id}`)
            fetchUsers()
        } catch (error) {
            console.log("Error while deleting :", error);

        }

    }



    return (

        <div className='grid grid-cols-2  p-10 gap-y-10'>

            {
                users.map((user) => {
                    return <div key={user._id} className="  from-[#0b1020] to-[#07060a] flex items-center justify-center px-6">
                        <div className="w-full max-w-lg bg-[#0f1116] border border-[#1b1b22] rounded-2xl shadow-2xl p-6">
                            <h1 className="text-2xl text-center font-semibold text-white mb-4">{user.username} Profile</h1>

                            <div className="space-y-6">
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="w-full md:w-40 flex flex-col items-center">
                                        {
                                            user.avatar.map((img, index) => {
                                                return <div key={index} className="w-25 h-25 rounded-full overflow-hidden border-2 border-[#23232a] shadow-inner">
                                                    <img
                                                        src={img}
                                                        alt="avatar"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            })
                                        }



                                    </div>

                                    <div className="">
                                        <div>
                                            <label className="block text-sm text-gray-300 mb-1">Full name</label>
                                            <div
                                                className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            >{user.username} </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm text-gray-300 mb-1">Email</label>
                                            <div

                                                className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            >{user.email}</div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm text-gray-300 mb-1">Location</label>
                                                <div

                                                    className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                >{user.location}</div>
                                            </div>
                                            <div>
                                                <label className="block text-sm text-gray-300 mb-1">Role</label>
                                                <div

                                                    className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                > {user.role}

                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-300 mb-1">Bio</label>
                                    <div

                                        rows="3"
                                        className="w-full bg-[#0b0b0d] border border-[#1f1f24] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none">{user.bio}
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                        <div

                                            className="w-4 h-4 rounded-sm bg-[#0b0b0d] accent-blue-500"
                                        >{user.verified}</div>
                                        <label className="text-sm text-gray-300">Verified account</label>
                                    </div>

                                    <div className="ml-auto text-sm text-gray-400">
                                        <div>Last Active: <span className="text-gray-200">2025-11-29T12:40:00Z</span></div>
                                        <div>Joined: <span className="text-gray-200">2024-05-22T10:00:00Z</span></div>
                                    </div>
                                </div>

                                <div className="bg-[#0c0c0f] border border-[#18181b] rounded-lg p-4 grid grid-cols-3 text-center">
                                    <div>
                                        <div className="text-lg font-semibold text-white">{user.followers}</div>

                                        <div className="text-xs text-gray-400">Followers</div>
                                    </div>
                                    <div>
                                        <div className="text-lg font-semibold text-white">{user.followings}</div>

                                        <div className="text-xs text-gray-400">Following</div>
                                    </div>
                                    <div>
                                        <div className="text-lg font-semibold text-white">{user.posts}</div>

                                        <div className="text-xs text-gray-400">Posts</div>
                                    </div>
                                </div>


                                <div className="flex gap-3">
                                    <button
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 text-sm font-medium transition"
                                    >
                                        Like
                                    </button>
                                    <button
                                        onClick={() => { deleteUserById(user._id) }}
                                        className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg py-3 text-sm font-medium transition"
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        </div>
                    </div>
                })
            }




        </div>
    )
}

export default ProfileList
