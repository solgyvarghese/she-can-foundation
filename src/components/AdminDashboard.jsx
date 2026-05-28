import { useEffect, useState } from "react";

function AdminDashboard() {

  const [contacts, setContacts] = useState([]);

  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {

    fetchContacts();

    fetchVolunteers();

  }, []);

  async function fetchContacts() {

    try {

      const response = await fetch(
        "http://localhost:5000/contacts"
      );

      const data = await response.json();

      setContacts(data);

    } catch (error) {

      console.log(error);

    }

  }

  async function fetchVolunteers() {

    try {

      const response = await fetch(
        "http://localhost:5000/volunteers"
      );

      const data = await response.json();

      setVolunteers(data);

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-6xl font-bold text-center mb-16">

        Admin Dashboard

      </h1>

      <div className="grid md:grid-cols-2 gap-10 mb-16">

        <div className="bg-zinc-900 rounded-[40px] p-10 text-center">

          <h2 className="text-4xl">

            Contact Messages

          </h2>

          <h1 className="text-8xl mt-6">

            {contacts.length}

          </h1>

        </div>

        <div className="bg-zinc-900 rounded-[40px] p-10 text-center">

          <h2 className="text-4xl">

            Volunteers

          </h2>

          <h1 className="text-8xl mt-6">

            {volunteers.length}

          </h1>

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-10">

        <div className="bg-white text-black rounded-[40px] p-10">

          <h1 className="text-5xl font-bold mb-10">

            Contact Submissions

          </h1>

          {
            contacts.map((item) => (

              <div
                key={item.id}
                className="border p-6 rounded-3xl mb-6"
              >

                <h2 className="text-2xl font-bold">

                  {item.name}

                </h2>

                <p className="mt-2">

                  {item.email}

                </p>

                <p className="mt-4">

                  {item.message}

                </p>

              </div>

            ))
          }

        </div>

        <div className="bg-white text-black rounded-[40px] p-10">

          <h1 className="text-5xl font-bold mb-10">

            Volunteers

          </h1>

          {
            volunteers.map((item) => (

              <div
                key={item.id}
                className="border p-6 rounded-3xl mb-6"
              >

                <h2 className="text-2xl font-bold">

                  {item.name}

                </h2>

                <p className="mt-2">

                  {item.email}

                </p>

                <p className="mt-4">

                  {item.phone}

                </p>

              </div>

            ))
          }

        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;