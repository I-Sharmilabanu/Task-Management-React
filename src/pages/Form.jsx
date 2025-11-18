import React from 'react'



const Form = ({ formData, handleFormDataChange, handleSubmit, editIndex }) {
    return (
        <div>
            <h1 className='text-black font-bold mb-4 text-4xl'>User Details</h1>
            <form className='border rounded-lg p-3 shadow-lg mx-auto max-w-3xl  bg-blue-300' onSubmit={handleSubmit}>
                <input type="text" placeholder="name" className='border rounded-lg w-full p-2 mb-2'
                    onChange={(e) => {
                        const { value } = e.target;
                        handleFormDataChange("name", value)
                    }

                    } required
                    value={formData.name}
                />
                <input type="email" placeholder='email' className='border rounded-lg w-full p-2 mb-2'
                 onChange={(e) => {
                    const { value } = e.target;
                    handleFormDataChange("email", value)
                }

                } required
                    value={formData.name}
                />
                <textarea type="message" placeholder='message' className='border rounded-lg w-full p-2 mb-2'
                 onChange={(e) => {
                    const { value } = e.target;
                    handleFormDataChange("message", value)
                }

                } required
                    value={formData.name}
                />
                <input type="option" placeholder='email' className='border rounded-lg w-full p-2 mb-2' 
                onChange={(e) => {
                    const { value } = e.target;
                    handleFormDataChange("option", value)
                }

                } required
                    value={formData.name}
                />
                <input type="date" placeholder='date' className='border rounded-lg w-full p-2 mb-2' 
                onChange={(e) => {
                    const { value } = e.target;
                    handleFormDataChange("date", value)
                }

                } required
                    value={formData.name}
                />

                <input type="select" placeholder='' className='border rounded-lg w-full p-2 mb-2' 
                onChange={(e) => {
                    const { value } = e.target;
                    handleFormDataChange("select", value)
                }

                } required
                    value={formData.name}
                />
                <div>
                    <button className="bg-blue-500 text-white px-4 py-4 rounded " type="submit">
                        {editIndex === null ? "Add" : "Edit"}</button>
                </div>

            </form>


        </div>
    );
};

export default Form;