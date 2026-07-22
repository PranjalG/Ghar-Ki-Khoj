const express = require('express');
const app = express();

const mongoose = require('./database/mongoose');

const Rental = require('./database/models/rentals');
const Userfav = require('./database/models/userfav');

app.use(express.json());

/*We have to enable CORS - Cross Origin Request Security */ 
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    // res.header("Access-Control-Allow-Methods", "GET, POST, HEAD OPTIONS, PUT, PATCH, DELETE");
    res.header("Access-Control-Allow-Methods", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

//GET
app.get('/rentals', (req, res) => {
    Rental.find({})
        .then((rentals) => {
            res.send(rentals);
        })
        .catch((error) => {
            console.log(error);
        });
    }
);

app.get('/rentals/:rentalId', (req, res) => {
    Rental.find({ _id: req.params.rentalId })
        .then((rentals) => {
            res.send(rentals);
        })
        .catch((error) => {
            console.log(error);
        });
    }
);

app.get('/userfavs/:emailId', (req, res) => {
    Userfav.find({ user_email: req.params.emailId })
        .then((userfavdata) => {
            res.send(userfavdata);
        })
        .catch((error) => {
            console.log(error);
        });
    }
);

//POST

app.post('/rentals', (req, res) => {
    new Rental({
        "owner" : req.body.owner,
        "owner_contact": req.body.owner_contact,
        "bedroom_type": req.body.bedroom_type,
        "family_preference": req.body.family_preference,
        "food_preference": req.body.food_preference,
        "type": req.body.type,
        "address": req.body.address,
        "city": req.body.city,
        "landmark": req.body.landmark,
        "expected_availability": req.body.expected_availability,
        "refree": req.body.refree,
        "refree_contact": req.body.refree_contact,
        "rent": req.body.rent,
        "last_update": req.body.last_update,
        "image_path" : req.body.image_path,
        "distance": req.body.distance, 
        "comments": req.body.comments,
        "created_by": req.body.created_by       
    }).save()
        .then((rentals) => {
            res.send(rentals);
        })
        .catch((error) => {
            console.log(error);
        });
});

app.post('/rentals/filtered', (req, res) => {
    //condition when user does not touch the filter form and just hits Apply filter button
    if(req.body.type == '' && req.body.btype == '' && req.body.famPref == '' && req.body.foodPref == '') {
        Rental.find({ distance: {$lte : req.body.distMark}, 
                      rent: {$lte : req.body.rentMark} })
        .then((rentals) => {
            res.send(rentals);
        })
        .catch((error) => {
            console.log(error);s
        });
    }
    //condition when user leaves any field empty
    else if(req.body.type == '' || req.body.btype == '' || req.body.famPref == '' || req.body.foodPref == '') {
        if(req.body.type == '' && req.body.btype != '' && req.body.famPref != '' && req.body.foodPref != ''){
            Rental.find({ bedroom_type: { $regex: req.body.btype},
                          family_preference : req.body.famPref,
                          food_preference : req.body.foodPref,
                          distance: {$lte : req.body.distMark}, 
                          rent: {$lte : req.body.rentMark} })
            .then((rentals) => {
              res.send(rentals);
            })
            .catch((error) => {
              console.log(error);s
            });
        }
        else if(req.body.type != '' && req.body.btype == '' && req.body.famPref != '' && req.body.foodPref != ''){
                Rental.find({ type: { $regex: req.body.type},
                              family_preference : req.body.famPref,
                              food_preference : req.body.foodPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if( req.body.type != '' && req.body.btype != ''&& req.body.famPref == '' && req.body.foodPref != '') {
                Rental.find({ type: { $regex:req.body.type},
                              bedroom_type :{ $regex: req.body.btype},
                              food_preference : req.body.foodPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if( req.body.type != '' && req.body.btype != '' && req.body.famPref != ''&& req.body.foodPref == ''){
                Rental.find({ type: { $regex: req.body.type},
                              family_preference : req.body.famPref,
                              bedroom_type :{ $regex: req.body.btype},
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        // condition when user leaves any two fields empty or untouched
        else if(req.body.type != '' && req.body.btype != '' && req.body.famPref == '' && req.body.foodPref == '') {
                Rental.find({ type : {$regex : req.body.type},
                              bedroom_type : {$regex : req.body.btype},
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type != '' && req.body.btype == '' && req.body.famPref != '' && req.body.foodPref == '') {
                Rental.find({ type : {$regex : req.body.type},
                              family_preference : req.body.famPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type != '' && req.body.btype == '' && req.body.famPref == '' && req.body.foodPref != '') {
                Rental.find({ type : {$regex : req.body.type},
                              food_preference : req.body.foodPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type == '' && req.body.btype != '' && req.body.famPref != '' && req.body.foodPref == '') {
                Rental.find({ bedroom_type : {$regex : req.body.btype},
                              family_preference : req.body.famPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type == '' && req.body.btype != '' && req.body.famPref == '' && req.body.foodPref != '') {
                Rental.find({ bedroom_type : {$regex : req.body.btype},
                              food_preference : req.body.foodPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type == '' && req.body.btype == '' && req.body.famPref != '' && req.body.foodPref != '') {
                Rental.find({ family_preference : req.body.famPref,
                              food_preference : req.body.foodPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
            // condition when user leaves any three fields empty or untouched
        else if(req.body.type != '' && req.body.btype == '' && req.body.famPref == '' && req.body.foodPref == '') {
                Rental.find({ type : {$regex : req.body.type},
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type == '' && req.body.btype != '' && req.body.famPref == '' && req.body.foodPref == '') {
                Rental.find({ bedroom_type : {$regex : req.body.btype},
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type == '' && req.body.btype == '' && req.body.famPref == '' && req.body.foodPref != '') {
                Rental.find({ food_preference : req.body.foodPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
        else if(req.body.type == '' && req.body.btype == '' && req.body.famPref != '' && req.body.foodPref == '') {
                Rental.find({ family_preference : req.body.famPref,
                              distance: {$lte : req.body.distMark}, 
                              rent: {$lte : req.body.rentMark} })
                .then((rentals) => {
                  res.send(rentals);
                })
                .catch((error) => {
                  console.log(error);s
                });
            }
    }
    else {
        Rental.find({ type: { $regex: req.body.type}, 
                      bedroom_type:{ $regex: req.body.btype}, 
                      family_preference: req.body.famPref, 
                      food_preference: req.body.foodPref,
                      distance: {$lte : req.body.distMark}, 
                      rent: {$lte : req.body.rentMark} 
                    })
        .then((rentals) => {
            res.send(rentals);
        })
        .catch((error) => {
            console.log(error);
        });
    }
});

app.post('/users', (req, res) => {
    new Userfav({
        "user_email" : req.body.user_email,
        "favourite_rentals" : req.body.favourite_rentals,
        "parameters": req.body.parameters
    }).save()
    .then((userData) => {
        res.send(userData);
    })
    .catch((error) => {
        console.log(error);
    });
})

app.post('/rentals/address', (req, res) => {
    Rental.find({ address: { $regex: req.body.address } })
        .then((rentals) => {
            res.send(rentals);
        })
        .catch((error) => {
            console.log(error);
        });
    }
);

// PATCH

app.patch('/rentals/:id', (req, res) => {
    Rental.findOneAndUpdate({
        "_id": req.params.id
    }, {$set: req.body})
    .then((rental) => {
        res.send(rental);
    })
    .catch((error) => {
        console.log(error);
    });
})

app.patch('/userfavs/:id', (req, res) => {
    Userfav.findByIdAndUpdate(req.params.id, {$set: {
        "favourite_rentals" : req.body.favourite_rentals
    }})
    .then((userfav) => {
        res.send(userfav);
    })
    .catch((error) => {
        console.log(error);
    });
})

app.patch('/users/:userEmail', (req, res) => {
    Userfav.findOneAndUpdate({
        "user_email" : req.params.userEmail
    }, {$set: { "parameters.rent" : req.body.rentChecked,
                "parameters.distance" : req.body.distanceChecked,
                "parameters.family_preference" : req.body.familyPrefChecked, 
                "parameters.food_preference" : req.body.foodPrefChecked,
                "parameters.expected_availability" : req.body.expectedAvailabilityChecked,
                "parameters.owner_contact" : req.body.ownerContactChecked
            }
    })
    .then((userData) => {
        res.send(userData);
    })
    .catch((error) => {
        console.log(error);
    });
})

//DELETE

app.delete('/rentals/:id', (req, res) => {
    Rental.findByIdAndDelete(req.params.id)
    .then((rental) => {
        res.send(rental);
    })
    .catch((error) => {
        console.log(error);
    });
})

app.listen(3000, () => {
    console.log("Server listening at port 3000");
});
