import { useState, useEffect } from "react";

const Customer = ({ customerPromise, onAddToInProgress, onCompleteTask }) => {
  const [tickets, setTickets] = useState([]);
  const [taskItems, setTaskItems] = useState([]); // In Task Status
  const [resolvedItems, setResolvedItems] = useState([]); // Resolved tasks

  useEffect(() => {
    customerPromise.then((data) => setTickets(Array.isArray(data) ? data : []));
  }, [customerPromise]);

  // Add ticket to Task Status
  const handleCardClick = (t) => {
    const exists = taskItems.some((x) => x.id === t.id);
    if (!exists) {
      setTaskItems((prev) => [...prev, { id: t.id, title: t.title }]);
      if (typeof onAddToInProgress === "function") onAddToInProgress();
    }
  };

  // Complete task
  const handleComplete = (item) => {
    setTaskItems((prev) => prev.filter((x) => x.id !== item.id));
    setTickets((prev) => prev.filter((t) => t.id !== item.id));
    setResolvedItems((prev) => [...prev, item]);
    if (typeof onCompleteTask === "function") onCompleteTask(item.id);
  };

  return (
    <section className="m-[55px] px-6 py-6 grid grid-cols-3 gap-6">
      {/* Left: Tickets list */}
      <div className="col-span-3 lg:col-span-2">
        <h2 className="text-xl font-semibold mb-4 text-black">Customer Tickets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tickets.map((t) => (
            <article
              key={t.id}
              onClick={() => handleCardClick(t)}
              className="bg-white border rounded-lg p-4 shadow-sm cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-gray-900">{t.title}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full capitalize bg-green-100 text-green-700">
                  {t.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">{t.description}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-3">
                <span>#{t.id}</span>
                <span className="font-medium">{t.priority} PRIORITY</span>
                <span>{t.customer}</span>
                <span>{t.createdAt}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Right: Task Status */}
      <aside className="col-span-3 lg:col-span-1">
        <h2 className="text-xl font-semibold text-black">Task Status</h2>
        <p className="text-sm text-gray-600 mb-4">Select a ticket to add to Task Status</p>

        <div className="bg-white border rounded-lg p-3 mb-6">
          {taskItems.length === 0 ? (
            <p className="text-sm text-gray-500">No selected tasks yet.</p>
          ) : (
            taskItems.map((item) => (
              <div key={item.id} className="bg-gray-50 border rounded-md p-3 mb-2">
                <h4 className="text-sm text-gray-800 text-center">{item.title}</h4>
                <div className="mt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleComplete(item)}
                    className="px-3 py-1.5 text-xs rounded-md bg-emerald-600 text-white"
                  >
                    Complete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <h3 className="text-lg font-semibold">Resolved Task</h3>
        <div className="bg-white border rounded-lg p-3">
          {resolvedItems.length === 0 ? (
            <p className="text-sm text-gray-500">No resolved tasks yet.</p>
          ) : (
            resolvedItems.map((item) => (
              <div key={item.id} className="text-sm text-gray-800">
                {item.title}
              </div>
            ))
          )}
        </div>
      </aside>
    </section>
  );
};

export default Customer;
