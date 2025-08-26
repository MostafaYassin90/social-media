import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "Infinite" });


// Sync User creation:
const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    const {id, first_name, last_name, email_addresss, image_url} = event.data
    let username = email_addresss[0].email_address.split('@')[0]
  },
);


// Create an empty array where we'll export future Inngest functions
export const functions = [];