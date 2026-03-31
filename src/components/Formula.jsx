export default function Chemical() {
  return (
    <>
      <p>
        <em>
          (a + b + c)<sup>3</sup> = a<sup>3</sup> + b<sup>3</sup> + c<sup>3</sup> + 6abc...
          <br />
          + 3(a<sup>2</sup>b + ab<sup>2</sup> + b<sup>2</sup>c + bc<sup>2</sup> + c<sup>2</sup>a + ca<sup>2</sup>)
        </em>
      </p>

      <p>
        <em>
          (a<sub>1</sub> + a<sub>2</sub> + ... + a<sub>n</sub>)<sup>2</sup> = 
          <br />
          = a<sub>1</sub><sup>2</sup> + a<sub>2</sub><sup>2</sup> + ... + a<sub>n</sub><sup>2</sup> 
          <br />
          + 2(a<sub>1</sub>a<sub>2</sub> + a<sub>1</sub>a<sub>3</sub> + ... a<sub>n-1</sub>a<sub>n</sub>)
        </em>
      </p>
    </>
  );
}