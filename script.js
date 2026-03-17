gsap.registerPlugin(ScrollTrigger);/**registro de plugin*/
//hacer una variable

let figura=document.getElementsByClassName("shape-fixed");
//saetear el estado inicial de esa figura

gsap.set(figura,{

    rotation:0,
    backgroundColor:"hsl(0,100%,50%)",
    //hue-matiz ll saturacion =intesidad
opacity:1,
borderRadius:"5%"

});
//animacion a partir del scroll
gsap.to(figura,{
    rotation:360,
    borderRadius:"50%",
    opacity:0.2,
    backgroundColor:"hsl(360,100%,50%)",
    ease:"none",
    scrollTrigger:{
        trigger:"body",
        start:"top top",
        end:"bottom bottom",
        scrub:true 
    }

})

gsap.to(figura, {
  rotation: 30,
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: true
  }
});