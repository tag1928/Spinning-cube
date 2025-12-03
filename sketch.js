const canvasWidth = 600;
const canvasHeight = 600;
const FOV = Math.PI * 2 / 3;
const TG = Math.tan(FOV / 2);

class ScreenPoint {
  constructor(x, y){
    this.x = x;
    this.y = y;
  }
}

const centerScreenPoint = new ScreenPoint(canvasWidth / 2, canvasHeight / 2);

function drawScreenPoint(screenPoint) {
  circle(screenPoint.x, screenPoint.y, 2);
}

function rotateScreenPoint(screenPoint, centerPoint, angle) {
  const deltaX = screenPoint.x - centerPoint.x;
  const deltaY = screenPoint.y - centerPoint.y;
  
  screenPoint.x = deltaX * Math.cos(angle) - deltaY * Math.sin(angle) + centerPoint.x;
  screenPoint.y = deltaX * Math.sin(angle) + deltaY * Math.cos(angle) + centerPoint.y;
  
  return screenPoint;
}

class SpacePoint {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
}

const centerSpacePoint = new SpacePoint(0, 0, 0);
const cameraPoint = new SpacePoint(0, 0, -100)
const zoom = 500;

function project(spacePoint)
{
  let camX = spacePoint.x - cameraPoint.x;
  let camY = spacePoint.y - cameraPoint.y;
  let camZ = spacePoint.z - cameraPoint.z;
  
  let x = camX / (camZ * TG) * zoom + canvasWidth / 2;
  let y = camY / (camZ * TG) * zoom * -1 + canvasHeight / 2;
  
  return new ScreenPoint(x,y);
}

function drawSpacePoint(spacePoint)
{
  drawScreenPoint(project(spacePoint));
}

function rotateSpacePointX(spacePoint, centerPoint, angle)
{
  const deltaY = spacePoint.y - centerPoint.y;
  const deltaZ = spacePoint.z - centerPoint.z;
  
  spacePoint.y = deltaY * Math.cos(angle) - deltaZ * Math.sin(angle) + centerPoint.y;
  spacePoint.z = deltaY * Math.sin(angle) + deltaZ * Math.cos(angle) + centerPoint.z;
  
  return spacePoint;
}

function rotateSpacePointY(spacePoint, centerPoint, angle)
{
  const deltaX = spacePoint.x - centerPoint.x;
  const deltaZ = spacePoint.z - centerPoint.z;
  
  spacePoint.x = deltaX * Math.cos(angle) + deltaZ * Math.sin(angle) + centerPoint.x;
  spacePoint.z = deltaZ * Math.cos(angle) - deltaX * Math.sin(angle) + centerPoint.z;
  
  return spacePoint;
}

function rotateSpacePointZ(spacePoint, centerPoint, angle)
{
  const deltaX = spacePoint.x - centerPoint.x;
  const deltaY = spacePoint.y - centerPoint.y;
  
  spacePoint.x = deltaX * Math.cos(angle) - deltaY * Math.sin(angle) + centerPoint.x;
  spacePoint.y = deltaY * Math.cos(angle) + deltaX * Math.sin(angle) + centerPoint.y;
  
  return spacePoint;
}

const points = [];
let angle = 0;

function setup() {
  points.push(
  new SpacePoint(-20, 20, -20),
  new SpacePoint(-20, 20, 20),
  new SpacePoint(20, 20, 20),
  new SpacePoint(20, 20, -20),
  new SpacePoint(-20, -20, -20),
  new SpacePoint(-20, -20, 20),
  new SpacePoint(20, -20, 20),
  new SpacePoint(20, -20, -20));
}

function draw() {
  createCanvas(canvasWidth, canvasHeight);
  background("white");
  fill("black");
  
  drawSpacePoint(centerSpacePoint);
  
  let spacePointBuffer;
  
  points.forEach(o => {
    spacePointBuffer = rotateSpacePointX(o, centerSpacePoint, angle);
    spacePointBuffer = rotateSpacePointY(o, centerSpacePoint, angle);
    spacePointBuffer = rotateSpacePointZ(o, centerSpacePoint, angle);
    drawSpacePoint(spacePointBuffer);
  });
  
  angle += Math.PI / 18000;
}