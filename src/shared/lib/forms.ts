export const formHandler = <T extends object>(values: T) => {
  return new Promise((resolve, reject) => {
    setTimeout(
      () => {
        const rnd = Math.random();
        console.log("rnd: ", rnd);
        if (rnd > 0.5) {
          resolve(values);
        } else {
          reject(new Error("Something goes wrong"));
        }
      },
      1e3 + Math.random() * 1e3,
    );
  });
};
