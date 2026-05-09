import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Order "mo:core/Order";

actor {
  public type Profile = {
    name : Text;
    bio : Text;
    skills : [Text];
    projects : [Text];
    contactEmail : Text;
  };

  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Int;
  };

  module ContactSubmission {
    public func compare(s1 : ContactSubmission, s2 : ContactSubmission) : Order.Order {
      Nat.compare(s1.id, s2.id);
    };
  };

  let contactSubmissions = Map.empty<Nat, ContactSubmission>();
  var latestId = 0;
  var profile : ?Profile = null;

  func getContactSubmissionInternal(id : Nat) : ContactSubmission {
    switch (contactSubmissions.get(id)) {
      case (null) { Runtime.trap("Contact submission does not exist") };
      case (?contactSubmission) { contactSubmission };
    };
  };

  // Contact Submissions

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, subject : Text, message : Text) : async Nat {
    let timestamp = Time.now();

    let submission : ContactSubmission = {
      id = latestId;
      name;
      email;
      subject;
      message;
      timestamp;
    };

    contactSubmissions.add(latestId, submission);
    latestId += 1;
    latestId - 1;
  };

  public shared ({ caller }) func deleteContactSubmission(id : Nat) : async () {
    ignore getContactSubmissionInternal(id);
    contactSubmissions.remove(id);
  };

  // Profile Management

  public shared ({ caller }) func updateProfile(newProfile : Profile) : async () {
    profile := ?newProfile;
  };

  // Read Functions

  public query ({ caller }) func getContactSubmission(id : Nat) : async ContactSubmission {
    getContactSubmissionInternal(id);
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.values().toArray().sort();
  };

  public query ({ caller }) func getProfile() : async Profile {
    switch (profile) {
      case (null) { Runtime.trap("Profile does not exist") };
      case (?profile) { profile };
    };
  };
};
