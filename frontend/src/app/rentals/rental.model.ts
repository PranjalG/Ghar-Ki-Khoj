export class Rental {
    public imagePath: string;
    public owner: string;
    public ownerContact: number;
    public city: string;
    public landmark: string;
    public address: string;
    public type: string;
    public bedroomType: string;
    public familyPref: string;
    public foodPref: string;
    public distance: number;
    public rent : number;
    public expectedAvailability : string;
    public refreeName : string;
    public refreeContact : number;
    public comments : string;
    public lastUpdate : string;

    constructor(
        imagePath: string,
        owner: string, 
        ownerContact : number,
        city : string,
        landmark : string,
        address : string,
        type: string, 
        bedroomType: string,
        familyPref : string,
        foodPref : string,
        distance: number,
        rent: number,
        expectedAvailability : string,
        refreeName : string,
        refreeContact : number,
        comments : string,
        lastUpdate : string
        ) 

        {
        this.imagePath = imagePath;
        this.owner = owner;
        this.ownerContact = ownerContact;
        this.city = city;
        this.landmark = landmark;
        this.address = address;
        this.type = type;
        this.bedroomType = bedroomType;
        this.familyPref = familyPref;
        this.foodPref = foodPref;
        this.distance = distance;
        this.rent = rent;
        this.expectedAvailability = expectedAvailability;
        this.refreeName = refreeName;
        this.refreeContact = refreeContact;
        this.comments = comments;
        this.lastUpdate = lastUpdate;
        }
}


    // {
    //     "Owner": "Vijay Khurdiya",
    //     "Owner Contact": 9950967724,
    //     "City": "Udaipur",
    //     "Landmark": "Glass Factory, Near BelMonte Hotel",
    //     "Address": "UIT Plot 3, Khurdiya House, Ravindra Nagar, Glass Factory, Udaipur",
    //     "Type": "Flat",
    //     "BedRoom Type": "1-BHK",
    //     "Family Preference": "Does not matter",
    //     "Food Preference": "Vegetarian ",
    //     "Distance (Km.)": 0.5,
    //     "Approximate Rent (INR)": 7000,
    //     "Expected Availability": "9\/30\/2022",
    //     "Refree Name": "Vijay Khurdiya",
    //     "Refree Contact": 9983861947,
    //     "Comments": "No Comments",
    //     "Last Update": "9\/8\/2022"
    //    }