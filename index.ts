// a function that searches for jobs

const searchJobs = async (city: string, profession: string) => {
  try {
    const result = `https://jobsearch.api.jobtechdev.se/search?q=${profession}%20${city}&offset=0&limit=1`;

    const response = await fetch(result);

    if (!response.ok) {
      throw new Error(
        `API request failed with status ${response.status}: ${response.statusText}`,
      );
    }
    const data = await response.json();

    if (!data.hits || data.hits.length === 0) {
      console.log(`\nNo ${profession} found in ${city}`);
      return;
    }

    console.log(`\nFound ${data.hits.length} ${profession} jobs in ${city}`);
    console.log("-".repeat(50));
    console.log(data);
    data.hits.forEach((job: any, index: number) => {
      const pubDate = new Date(job.publication_date);
      //console.log("pubDate: " + pubDate);
      console.log(`${index + 1}.${job.headline}`);
      console.log(`Company: ${job.employer.name}`);
      //full employer object
      console.dir(job.employer, { depth: 1 }); // CORRECT
      console.dir(job.must_have, { depth: 1 }); // CORRECT
      console.dir(job.nice_to_have, { depth: 2 }); // CORRECT
      console.log(`Location: ${job.workplace_address.municipality}`);
      console.log(`Publication: ${pubDate.toISOString().split("T")[0]}`);
      console.log("-".repeat(50));
    });
  } catch (error) {
    console.error("Error: " + error);
  }
};

const runApp = () => {
  try {
    console.log("Welcome to this Job Search App!");
    console.log("This app seaches for jobs using JobSearch API.");
    const city = "stockholm";
    const profession = "fullstack";
    searchJobs(city, profession);
  } catch (error) {
    console.error("Error: " + error);
  }
};

runApp();

//a function that runs our app

//the command to start everything
