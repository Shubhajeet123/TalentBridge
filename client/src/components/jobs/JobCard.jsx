const JobCard = ({ job }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl duration-300">

      <h2 className="text-2xl font-bold mb-2">
        {job.title}
      </h2>

      <p className="text-gray-600 mb-2">
        {job.company}
      </p>

      <p className="text-gray-500 mb-4">
        {job.location}
      </p>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
        Apply Now
      </button>

    </div>
  );
};

export default JobCard;