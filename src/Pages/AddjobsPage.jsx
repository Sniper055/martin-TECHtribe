import React from 'react'

const AddjobsPage = () => {
  return (
    <div className="max-w-lg mx-auto my-8 p-8 border border-gray-200 rounded-lg bg-white shadow">
      <h2 className="text-2xl font-semibold mb-6 text-center">Add New Job</h2>
      <form>
        <div className="mb-4">
          <label htmlFor="jobtype" className="block mb-1 font-medium">Job Type</label>
          <select
            id="jobtype"
            name="jobtype"
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select job type</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="jobtitle" className="block mb-1 font-medium">Job Title</label>
          <input
            type="text"
            id="jobtitle"
            name="jobtitle"
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block mb-1 font-medium">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="salary" className="block mb-1 font-medium">Salary</label>
          <select
            id="salary"
            name="salary"
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select salary range</option>
            <option value="$20 - $50">$20 - $50</option>
            <option value="$51 - $60">$51 - $60"</option>
            <option value="$61 - $70">$61 - $70</option>
            <option value="$71 - $80">$71 - $80</option>
            <option value="$81 - $90">$81 - $90</option>
            <option value="$91 - $100">$91 - $100</option>
            <option value="$101 - $110">$101 - $110</option>
            
            <option value="Above $120">Above $120</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="companyname" className="block mb-1 font-medium">Company Name</label>
          <input
            type="text"
            id="companyname"
            name="companyname"
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="phone" className="block mb-1 font-medium">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="joblocation" className="block mb-1 font-medium">Job Location</label>
          <input
            type="text"
            id="joblocation"
            name="joblocation"
            required
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 px-6 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
        >
          Add Job
        </button>
      </form>
    </div>
  )
}

export default AddjobsPage