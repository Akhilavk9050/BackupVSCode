sap.ui.define(["sap/ui/model/json/JSONModel"], function (JSONModel) {
  "use strict";

  return {
    createEmployeeModel: function () {
      var oData = {
        Employees: [
          {
            EmpNo: "E001",
            EmpName: "Akhila",
            DateOfJoining: "2021-01-10",
            Grade: "G5",
            Role: "Developer",
            Company: "SAP",
          },
          {
            EmpNo: "E002",
            EmpName: "Rahul",
            DateOfJoining: "2020-06-15",
            Grade: "G4",
            Role: "Tester",
            Company: "Infosys",
          },
          {
            EmpNo: "E003",
            EmpName: "Sneha",
            DateOfJoining: "2019-03-20",
            Grade: "G6",
            Role: "Manager",
            Company: "TCS",
          },
          {
            EmpNo: "E004",
            EmpName: "Ankit",
            DateOfJoining: "2022-08-01",
            Grade: "G5",
            Role: "Lead",
            Company: "SAP",
          },
        ],

       Form: {
          EmpNo: "",
          EmpName: "",
          DateOfJoining: "",
          DOB: "",
          Gender: "",
          Grade: "",
          Role: "",
          Department: "",
          Company: "",
          EmploymentType: "",
          Email: "",
          Phone: "",
          EmergencyPhone: "",
          Address: "",
          City: "",
          State: "",
          Pincode: "",
        },

        Filters: {
          Grades: [ 
            { key: "G3", text: "G3" },
            { key: "G4", text: "G4" },
            { key: "G5", text: "G5" },
            { key: "G6", text: "G6" },
          ],
          Roles: [
            { key: "Developer", text: "Developer" },
            { key: "Tester", text: "Tester" },
            { key: "Manager", text: "Manager" },
            { key: "Lead", text: "Lead" },
          ],
          Companies: [
            { key: "SAP", text: "SAP" },
            { key: "Infosys", text: "Infosys" },
            { key: "TCS", text: "TCS" },
            { key: "Wipro", text: "Wipro" },
          ],
        },

        SelectedEmployee: {
          EmpNo: "",
          EmpName: "",
          DateOfJoining: "",
          Grade: "",
          Role: "",
          Company: "",
        },

        Flags: {
          isEdit: false,
        },
         States: [
                    { key: "KA", text: "Karnataka" },
                    { key: "MH", text: "Maharashtra" },
                    { key: "TN", text: "Tamil Nadu" },
                    { key: "KL", text: "Kerala" },
                    { key: "AP", text: "Andhra Pradesh" },
                    { key: "TS", text: "Telangana" },
                    { key: "UP", text: "Uttar Pradesh" },
                    { key: "DL", text: "Delhi" },
                    { key: "GJ", text: "Gujarat" },
                    { key: "RJ", text: "Rajasthan" },
                    { key: "WB", text: "West Bengal" },
                    { key: "MP", text: "Madhya Pradesh" },
                    { key: "PB", text: "Punjab" },
                    { key: "HR", text: "Haryana" },
                    { key: "BR", text: "Bihar" },
                    { key: "OD", text: "Odisha" },
                    { key: "JH", text: "Jharkhand" },
                    { key: "CG", text: "Chhattisgarh" },
                    { key: "AS", text: "Assam" },
                    { key: "JK", text: "Jammu and Kashmir" }
                ],
                  CitiesMaster: {
                    KA: [
                        { key: "BLR", text: "Bengaluru" },
                        { key: "MYS", text: "Mysuru" },
                        { key: "HUB", text: "Hubballi" },
                        { key: "MNG", text: "Mangaluru" },
                        { key: "GLB", text: "Kalaburagi" }
                    ],
                    MH: [
                        { key: "MUM", text: "Mumbai" },
                        { key: "PUN", text: "Pune" },
                        { key: "NGP", text: "Nagpur" },
                        { key: "NSK", text: "Nashik" },
                        { key: "AUR", text: "Aurangabad" }
                    ],
                    TN: [
                        { key: "CHE", text: "Chennai" },
                        { key: "CBE", text: "Coimbatore" },
                        { key: "MDU", text: "Madurai" },
                        { key: "TRI", text: "Trichy" }
                    ],
                    KL: [
                        { key: "TVM", text: "Thiruvananthapuram" },
                        { key: "KOC", text: "Kochi" },
                        { key: "CLT", text: "Kozhikode" }
                    ],
                    AP: [
                        { key: "VJA", text: "Vijayawada" },
                        { key: "VSK", text: "Visakhapatnam" },
                        { key: "TPT", text: "Tirupati" }
                    ],
                    TS: [
                        { key: "HYD", text: "Hyderabad" },
                        { key: "WGL", text: "Warangal" },
                        { key: "NZB", text: "Nizamabad" }
                    ],
                    UP: [
                        { key: "LKO", text: "Lucknow" },
                        { key: "KNP", text: "Kanpur" },
                        { key: "VNS", text: "Varanasi" },
                        { key: "AGR", text: "Agra" }
                    ],
                    DL: [
                        { key: "NDL", text: "New Delhi" }
                    ],
                    GJ: [
                        { key: "AMD", text: "Ahmedabad" },
                        { key: "SRAT", text: "Surat" },
                        { key: "RJK", text: "Rajkot" }
                    ],
                    RJ: [
                        { key: "JPR", text: "Jaipur" },
                        { key: "JDP", text: "Jodhpur" },
                        { key: "UDA", text: "Udaipur" }
                    ],
                    WB: [
                        { key: "KOL", text: "Kolkata" },
                        { key: "DGP", text: "Durgapur" }
                    ],
                    MP: [
                        { key: "BPL", text: "Bhopal" },
                        { key: "IDR", text: "Indore" }
                    ],
                    PB: [
                        { key: "LDH", text: "Ludhiana" },
                        { key: "ASR", text: "Amritsar" }
                    ],
                    HR: [
                        { key: "GGN", text: "Gurugram" },
                        { key: "FBD", text: "Faridabad" }
                    ],
                    BR: [
                        { key: "PAT", text: "Patna" },
                        { key: "GYA", text: "Gaya" }
                    ],
                    OD: [
                        { key: "BBS", text: "Bhubaneswar" },
                        { key: "CTC", text: "Cuttack" }
                    ],
                    JH: [
                        { key: "RNC", text: "Ranchi" },
                        { key: "JSD", text: "Jamshedpur" }
                    ],
                    CG: [
                        { key: "RPR", text: "Raipur" },
                        { key: "BSP", text: "Bilaspur" }
                    ],
                    AS: [
                        { key: "GHY", text: "Guwahati" },
                        { key: "SLG", text: "Silchar" }
                    ],
                    JK: [
                        { key: "SXR", text: "Srinagar" },
                        { key: "JMU", text: "Jammu" }
                    ]
                },

              
                Cities: [],

                
                Form: {
                    State: "",
                    City: ""
                }
       
      };

      // 🔹 IMPORTANT: return JSONModel
      return new JSONModel(oData);
    },
  };
});
