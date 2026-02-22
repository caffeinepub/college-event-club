import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Event = {
    title : Text;
    date : Text;
    description : Text;
    posterUrl : Text;
  };

  type Registration = {
    name : Text;
    email : Text;
    phone : Text;
    department : Text;
    paymentStatus : PaymentStatus;
  };

  type PaymentStatus = {
    #Pending;
    #Completed : PaymentDetails;
  };

  type PaymentDetails = {
    transactionId : Text;
    paymentMethod : PaymentMethod;
    verificationStatus : VerificationStatus;
  };

  type PaymentMethod = {
    #QRCode;
    #Online;
    #Cash;
  };

  type VerificationStatus = {
    #Pending;
    #Verified;
    #Failed;
  };

  let events = List.empty<Event>();
  let registrations = List.empty<Registration>();
  let gallery = List.empty<Text>();

  // Event Management
  public shared ({ caller }) func addEvent(title : Text, date : Text, description : Text, posterUrl : Text) : async () {
    if (caller.toText() != "2vxsx-fae") {
      Runtime.trap("Only administrators can add events");
    };
    let event : Event = {
      title;
      date;
      description;
      posterUrl;
    };
    events.add(event);
  };

  public query ({ caller }) func getEvents() : async [Event] {
    events.toArray();
  };

  // Registration Management
  public shared ({ caller }) func register(
    name : Text,
    email : Text,
    phone : Text,
    department : Text,
    paymentMethod : PaymentMethod,
    transactionId : ?Text,
  ) : async () {
    let paymentStatus = switch (transactionId) {
      case (null) { #Pending };
      case (?id) {
        #Completed({
          transactionId = id;
          paymentMethod;
          verificationStatus = #Pending;
        });
      };
    };

    let registration : Registration = {
      name;
      email;
      phone;
      department;
      paymentStatus;
    };
    registrations.add(registration);
  };

  public shared ({ caller }) func updatePaymentStatus(email : Text, transactionId : Text, paymentMethod : PaymentMethod) : async () {
    let updatedRegistrations = registrations.map<Registration, Registration>(
      func(reg) {
        if (reg.email == email) {
          {
            reg with
            paymentStatus = #Completed({
              transactionId;
              paymentMethod;
              verificationStatus = #Pending;
            })
          };
        } else {
          reg;
        };
      }
    );
    registrations.clear();
    registrations.addAll(updatedRegistrations.values());
  };

  public shared ({ caller }) func updateVerificationStatus(transactionId : Text, status : VerificationStatus) : async () {
    let updatedRegistrations = registrations.map<Registration, Registration>(
      func(reg) {
        switch (reg.paymentStatus) {
          case (#Completed(details)) {
            if (details.transactionId == transactionId) {
              {
                reg with
                paymentStatus = #Completed({
                  details with
                  verificationStatus = status;
                });
              };
            } else {
              reg;
            };
          };
          case (_) { reg };
        };
      }
    );
    registrations.clear();
    registrations.addAll(updatedRegistrations.values());
  };

  public query ({ caller }) func getRegistrations() : async [Registration] {
    registrations.toArray();
  };

  // Gallery Management
  public shared ({ caller }) func addGalleryImage(imageUrl : Text) : async () {
    if (caller.toText() != "2vxsx-fae") {
      Runtime.trap("Only administrators can add gallery images");
    };
    gallery.add(imageUrl);
  };

  public query ({ caller }) func getGallery() : async [Text] {
    gallery.toArray();
  };
};
