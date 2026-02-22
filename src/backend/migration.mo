import List "mo:core/List";

module {
  type OldRegistration = {
    name : Text;
    email : Text;
    phone : Text;
    department : Text;
  };

  type OldActor = {
    events : List.List<{
      title : Text;
      date : Text;
      description : Text;
      posterUrl : Text;
    }>;
    registrations : List.List<OldRegistration>;
    gallery : List.List<Text>;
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

  type PaymentDetails = {
    transactionId : Text;
    paymentMethod : PaymentMethod;
    verificationStatus : VerificationStatus;
  };

  type PaymentStatus = {
    #Pending;
    #Completed : PaymentDetails;
  };

  type NewRegistration = {
    name : Text;
    email : Text;
    phone : Text;
    department : Text;
    paymentStatus : PaymentStatus;
  };

  type NewActor = {
    events : List.List<{
      title : Text;
      date : Text;
      description : Text;
      posterUrl : Text;
    }>;
    registrations : List.List<NewRegistration>;
    gallery : List.List<Text>;
  };

  public func run(old : OldActor) : NewActor {
    let newRegistrations = old.registrations.map<OldRegistration, NewRegistration>(
      func(reg) {
        {
          reg with
          paymentStatus = #Pending;
        };
      }
    );
    {
      old with
      registrations = newRegistrations;
    };
  };
};
