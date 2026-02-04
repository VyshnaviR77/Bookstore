import React from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSidebar from '../components/AdminSidebar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import { faUsers } from '@fortawesome/free-solid-svg-icons'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

function AdmindashBoard() {
  const data = [
    {
      name: 'Page A',
      uv: 4000,
      pv: 2400,
    },
    {
      name: 'Page B',
      uv: 3000,
      pv: 1398,
    },
    {
      name: 'Page C',
      uv: 2000,
      pv: 9800,
    },
    {
      name: 'Page D',
      uv: 2780,
      pv: 3908,
    },
    {
      name: 'Page E',
      uv: 1890,
      pv: 4800,
    },
    {
      name: 'Page F',
      uv: 2390,
      pv: 3800,
    },
    {
      name: 'Page G',
      uv: 3490,
      pv: 4300,
    },
  ];
  // pie chart
  const data01 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
    { name: 'Group E', value: 278 },
    { name: 'Group F', value: 189 },
  ];

  const data02 = [
    { name: 'Group A', value: 2400 },
    { name: 'Group B', value: 4567 },
    { name: 'Group C', value: 1398 },
    { name: 'Group D', value: 9800 },
    { name: 'Group E', value: 3908 },
    { name: 'Group F', value: 4800 },
  ];

  return (
    <div>
      <AdminHeader />
      <div className=' flex flex-col md:grid grid-cols-4 gap-5'>
        <div className='md:col-span-1 gap-2 flex justify-center items-center '>
          <AdminSidebar />
        </div>


        <div className='col-span-3'>
          <h1 className='text-2xl text-center font-bold my-10 '>Dashboard</h1>

          <div className="flex flex-col md:grid grid-cols-3 gap-5">

            {/* Card 1 */}
            <div className="flex items-center justify-between bg-blue-900 text-white rounded-xl shadow-lg p-6">
              {/* Left side - icon */}
              <div className="text-4xl">
                <FontAwesomeIcon icon={faBook} />
              </div>
              {/* Right side - text */}
              <div className="text-right">
                <h2 className="text-lg font-semibold">Total number of Books</h2>
                <p className="text-3xl font-bold mt-2">100 +</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex items-center justify-between bg-green-900 text-white rounded-xl shadow-lg p-6">
              <div className="text-4xl">
                <FontAwesomeIcon icon={faUsers} />
              </div>
              <div className="text-right">
                <h2 className="text-lg font-semibold">Total number of Users</h2>
                <p className="text-3xl font-bold mt-2">100 +</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex items-center justify-between bg-yellow-500 text-white rounded-xl shadow-lg p-6">
              <div className="text-4xl">
                <FontAwesomeIcon icon={faUser} />
              </div>
              <div className="text-right">
                <h2 className="text-lg font-semibold">Total number of Employees</h2>
                <p className="text-3xl font-bold mt-2">100 +</p>
              </div>
            </div>
          </div>
          <div className='md:grid grid-cols-2 mt-14' >
            <div className='w-full h-80'>
              <ResponsiveContainer width='100%' height="100%" > {/* make the barchart responsive with parent tag */}
                <BarChart data={data}>  {/* indicates the bar chart data attribute hold the data to be displayed  */}
                  <CartesianGrid strokeDasharray="3 3" />  {/* grid dash -3px 3px width and gap */}
                  <XAxis dataKey="name" /> {/* represent x-axis */}
                  <YAxis width="auto" />  {/*represent y-axis*/}
                  <Tooltip />  {/*represent the data-square */}
                  <Legend />  {/*data fetch with the help of legend*/}
                  <Bar dataKey="pv" fill="#8884d8" />  {/* indicate the bar,datakey-data to display ,fill-color */}
                  <Bar dataKey="uv" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* pie chart */}
            <div className='w-full h-80'>
              <ResponsiveContainer width='100%' height="100%" >
                <PieChart>
                  <Pie
                    data={data01} dataKey="value" nameKey="name" cx="50%"
                    cy="50%" outerRadius="50%" fill="#8884d8" 
                  />
                  <Pie data={data02} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius="60%" outerRadius="80%"
                    fill="#82ca9d" label/>
                </PieChart>

              </ResponsiveContainer>
            </div>

          </div>



        </div>
      </div>

      <Footer />
    </div>
  )
}

export default AdmindashBoard
