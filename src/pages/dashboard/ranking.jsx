import withAuth from "@/HOC/withAuth";
import React from "react";
import DataTable from "react-data-table-component";

const mockData = [
  {
    rank: 1,
    name: "John Doe",
    points: 1200,
    country: "USA",
    lastUpdated: "2025-01-20",
    avatar: "/images/hasan.jpg",
  },
  {
    rank: 2,
    name: "Jane Smith",
    points: 1150,
    country: "Canada",
    lastUpdated: "2025-01-19",
    avatar: "/images/hasan.jpg",
  },
  {
    rank: 3,
    name: "Alice Johnson",
    points: 1120,
    country: "UK",
    lastUpdated: "2025-01-18",
    avatar: "/images/hasan.jpg",
  },
  {
    rank: 4,
    name: "Bob Williams",
    points: 1100,
    country: "Australia",
    lastUpdated: "2025-01-17",
    avatar: "/images/hasan.jpg",
  },
  {
    rank: 5,
    name: "Chris Evans",
    points: 1080,
    country: "Germany",
    lastUpdated: "2025-01-16",
    avatar: "/images/hasan.jpg",
  },
];

// Define the columns for the table
const columns = [
  {
    name: "Rank",
    selector: (row) => row.rank,
    sortable: true,
    center: true,
    width: "80px",
  },
  {
    name: "Profile",
    cell: (row) => (
      <img
        src={row.avatar}
        alt={row.name}
        className="w-10 h-10 rounded-full mx-auto"
      />
    ),
    center: true,
    width: "120px",
  },
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Country",
    selector: (row) => row.country,
    sortable: true,
  },
  {
    name: "Points",
    selector: (row) => row.points,
    sortable: true,
    center: true,
  },
  {
    name: "Last Updated",
    selector: (row) => row.lastUpdated,
    sortable: true,
    center: true,
  },
];

const Ranking = () => {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-6 text-center">
          Ranking
        </h1>

        {/* React Data Table */}
        <DataTable
          columns={columns}
          data={mockData}
          customStyles={{
            rows: {
              style: {
                minHeight: "60px", // override the row height
              },
            },
            headCells: {
              style: {
                backgroundColor: "#3b82f6", // Tailwind `blue-500`
                color: "white",
                fontWeight: "bold",
               
              },
            },
          }}
          pagination
          highlightOnHover
          striped
        />
      </div>
    </div>
  );
};

export default withAuth(Ranking);
