import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Tickets from "./components/Tickets";
import Customer from "./components/customer/Customer";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const fetchCustomer = async () => {
  const res = await fetch("/customer.json");
  return res.json();
};

function App() {
  const [tickets, setTickets] = useState([]);
  const [inProgressCount, setInProgressCount] = useState(0);
  const [resolvedCount, setResolvedCount] = useState(0);

  useEffect(() => {
    fetchCustomer().then((data) => setTickets(Array.isArray(data) ? data : []));
  }, []);

  // Handler to add a ticket to Task Status
  const handleAddToInProgress = () => {
    setInProgressCount((prev) => prev + 1);
  };

  // Handler to mark a task as complete
  const handleCompleteTask = (ticketId) => {
    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    setInProgressCount((prev) => (prev > 0 ? prev - 1 : 0));
    setResolvedCount((prev) => prev + 1);
  };
  

  return (
    <>
      <Header />
      <Tickets inProgressCount={inProgressCount} resolvedCount={resolvedCount} />
      <Customer
        customerPromise={Promise.resolve(tickets)}
        onAddToInProgress={handleAddToInProgress}
        onCompleteTask={handleCompleteTask}
      />



      {/* footer */}
      <footer className="bg-black text-white px-20 py-12 max-w-[1550px] mt-20">
        <div className="flex flex-wrap justify-between gap-14">
          <div className="flex-1 min-w-[200px]">
            <h2 className="font-bold text-lg mb-4">CS — Ticket System</h2>
            <p className="text-sm leading-relaxed">
                  Ticket is 
            </p>
          </div>
          <div className="flex flex-col gap-2 min-w-[120px]">
            <h3 className="font-semibold mb-3">Company</h3>
            <a href="#" className="text-sm hover:underline">About Us</a>
            <a href="#" className="text-sm hover:underline">Our Mission</a>
            <a href="#" className="text-sm hover:underline">Contact Saled</a>
          </div>
          <div className="flex flex-col gap-2 min-w-[120px]">
            <h3 className="font-semibold mb-3">Services</h3>
            <a href="#" className="text-sm hover:underline">Products & Services</a>
            <a href="#" className="text-sm hover:underline">Customer Stories</a>
            <a href="#" className="text-sm hover:underline">Download Apps</a>
          </div>
          <div className="flex flex-col gap-2 min-w-[120px]">
            <h3 className="font-semibold mb-3">Information</h3>
            <a href="#" className="text-sm hover:underline">Privacy Policy</a>
            <a href="#" className="text-sm hover:underline">Terms & Conditions</a>
            <a href="#" className="text-sm hover:underline">Join Us</a>
          </div>
          <div className="flex flex-col gap-2 min-w-[120px]">
            <h3 className="font-semibold mb-3">Social Links</h3>
            <p className="text-sm">@CS — Ticket System</p>
            <p className="text-sm">@CS — Ticket</p>
            <p className="text-sm">@CS — Ticket System</p>
            <p className="text-sm">support@cst.com</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-14 pt-4 text-center text-xs text-gray-400">
          © 2025 CS — Ticket System. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
