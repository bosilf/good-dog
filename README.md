# Good Dog

ripple button: The ripple animation comes from Animate UI, Originally I downloaded its component files into the project, but switched to installing @animate-ui so I could import the button directly instead of keeping a local copy.

API's: dogapi.dog for the breed-info and dog.ceo for the images.

To connect the two different apis so that the breed would get the breed info from the dogapi.dog i clicked on every dog breed and added the ones that had the unmatching names to the breedAliases in breedInfo. 

/data/names.json and /quotes.json generated with gpt ai

I moved the loadingDogTestimonials function outside the DogGallery because the names and quotes would be random anyways.

a hash is used for the dognames in the BreedGallery so that the dogs would have the same name.