/************** 
 * Shang *
 **************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.1.3.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'shang';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(Instruction1RoutineBegin());
flowScheduler.add(Instruction1RoutineEachFrame());
flowScheduler.add(Instruction1RoutineEnd());
const outer_study_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(outer_study_loopLoopBegin(outer_study_loopLoopScheduler));
flowScheduler.add(outer_study_loopLoopScheduler);
flowScheduler.add(outer_study_loopLoopEnd);




flowScheduler.add(DistractionRoutineBegin());
flowScheduler.add(DistractionRoutineEachFrame());
flowScheduler.add(DistractionRoutineEnd());
flowScheduler.add(Instruction2RoutineBegin());
flowScheduler.add(Instruction2RoutineEachFrame());
flowScheduler.add(Instruction2RoutineEnd());
const test_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(test_loopLoopBegin(test_loopLoopScheduler));
flowScheduler.add(test_loopLoopScheduler);
flowScheduler.add(test_loopLoopEnd);




flowScheduler.add(GoodbyeRoutineBegin());
flowScheduler.add(GoodbyeRoutineEachFrame());
flowScheduler.add(GoodbyeRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'study_list.xlsx', 'path': 'study_list.xlsx'},
    {'name': 'caisetx1.jpg', 'path': 'caisetx1.jpg'},
    {'name': 'caisetx2.jpg', 'path': 'caisetx2.jpg'},
    {'name': 'caisetx3.jpg', 'path': 'caisetx3.jpg'},
    {'name': 'caisetx4.jpg', 'path': 'caisetx4.jpg'},
    {'name': 'caisetx5.jpg', 'path': 'caisetx5.jpg'},
    {'name': 'caisetx6.jpg', 'path': 'caisetx6.jpg'},
    {'name': 'caisetx7.jpg', 'path': 'caisetx7.jpg'},
    {'name': 'caisetx8.jpg', 'path': 'caisetx8.jpg'},
    {'name': 'caisetx9.jpg', 'path': 'caisetx9.jpg'},
    {'name': 'caisetx10.jpg', 'path': 'caisetx10.jpg'},
    {'name': 'caisewz1.jpg', 'path': 'caisewz1.jpg'},
    {'name': 'caisewz2.jpg', 'path': 'caisewz2.jpg'},
    {'name': 'caisewz3.jpg', 'path': 'caisewz3.jpg'},
    {'name': 'caisewz4.jpg', 'path': 'caisewz4.jpg'},
    {'name': 'caisewz5.jpg', 'path': 'caisewz5.jpg'},
    {'name': 'caisewz6.jpg', 'path': 'caisewz6.jpg'},
    {'name': 'caisewz7.jpg', 'path': 'caisewz7.jpg'},
    {'name': 'caisewz8.jpg', 'path': 'caisewz8.jpg'},
    {'name': 'caisewz9.jpg', 'path': 'caisewz9.jpg'},
    {'name': 'caisewz10.jpg', 'path': 'caisewz10.jpg'},
    {'name': 'heibaitx1.jpg', 'path': 'heibaitx1.jpg'},
    {'name': 'heibaitx2.jpg', 'path': 'heibaitx2.jpg'},
    {'name': 'heibaitx3.jpg', 'path': 'heibaitx3.jpg'},
    {'name': 'heibaitx4.jpg', 'path': 'heibaitx4.jpg'},
    {'name': 'heibaitx5.jpg', 'path': 'heibaitx5.jpg'},
    {'name': 'heibaitx6.jpg', 'path': 'heibaitx6.jpg'},
    {'name': 'heibaitx7.jpg', 'path': 'heibaitx7.jpg'},
    {'name': 'heibaitx8.jpg', 'path': 'heibaitx8.jpg'},
    {'name': 'heibaitx9.jpg', 'path': 'heibaitx9.jpg'},
    {'name': 'heibaitx10.jpg', 'path': 'heibaitx10.jpg'},
    {'name': 'heibaiwz1.jpg', 'path': 'heibaiwz1.jpg'},
    {'name': 'heibaiwz2.jpg', 'path': 'heibaiwz2.jpg'},
    {'name': 'heibaiwz3.jpg', 'path': 'heibaiwz3.jpg'},
    {'name': 'heibaiwz4.jpg', 'path': 'heibaiwz4.jpg'},
    {'name': 'heibaiwz5.jpg', 'path': 'heibaiwz5.jpg'},
    {'name': 'heibaiwz6.jpg', 'path': 'heibaiwz6.jpg'},
    {'name': 'heibaiwz7.jpg', 'path': 'heibaiwz7.jpg'},
    {'name': 'heibaiwz8.jpg', 'path': 'heibaiwz8.jpg'},
    {'name': 'heibaiwz9.jpg', 'path': 'heibaiwz9.jpg'},
    {'name': 'heibaiwz10.jpg', 'path': 'heibaiwz10.jpg'},
    {'name': 'test_list.xlsx', 'path': 'test_list.xlsx'},
    {'name': 'caisetx1.jpg', 'path': 'caisetx1.jpg'},
    {'name': 'caisetx2.jpg', 'path': 'caisetx2.jpg'},
    {'name': 'caisetx3.jpg', 'path': 'caisetx3.jpg'},
    {'name': 'caisetx4.jpg', 'path': 'caisetx4.jpg'},
    {'name': 'caisetx5.jpg', 'path': 'caisetx5.jpg'},
    {'name': 'caisetx6.jpg', 'path': 'caisetx6.jpg'},
    {'name': 'caisetx7.jpg', 'path': 'caisetx7.jpg'},
    {'name': 'caisetx8.jpg', 'path': 'caisetx8.jpg'},
    {'name': 'caisetx9.jpg', 'path': 'caisetx9.jpg'},
    {'name': 'caisetx10.jpg', 'path': 'caisetx10.jpg'},
    {'name': 'caisetx11.jpg', 'path': 'caisetx11.jpg'},
    {'name': 'caisewz1.jpg', 'path': 'caisewz1.jpg'},
    {'name': 'caisewz2.jpg', 'path': 'caisewz2.jpg'},
    {'name': 'caisewz3.jpg', 'path': 'caisewz3.jpg'},
    {'name': 'caisewz4.jpg', 'path': 'caisewz4.jpg'},
    {'name': 'caisewz5.jpg', 'path': 'caisewz5.jpg'},
    {'name': 'caisewz6.jpg', 'path': 'caisewz6.jpg'},
    {'name': 'caisewz7.jpg', 'path': 'caisewz7.jpg'},
    {'name': 'caisewz8.jpg', 'path': 'caisewz8.jpg'},
    {'name': 'caisewz9.jpg', 'path': 'caisewz9.jpg'},
    {'name': 'caisewz10.jpg', 'path': 'caisewz10.jpg'},
    {'name': 'caisewz11.jpg', 'path': 'caisewz11.jpg'},
    {'name': 'caisewz12.jpg', 'path': 'caisewz12.jpg'},
    {'name': 'heibaitx1.jpg', 'path': 'heibaitx1.jpg'},
    {'name': 'heibaitx2.jpg', 'path': 'heibaitx2.jpg'},
    {'name': 'heibaitx3.jpg', 'path': 'heibaitx3.jpg'},
    {'name': 'heibaitx4.jpg', 'path': 'heibaitx4.jpg'},
    {'name': 'heibaitx5.jpg', 'path': 'heibaitx5.jpg'},
    {'name': 'heibaitx6.jpg', 'path': 'heibaitx6.jpg'},
    {'name': 'heibaitx7.jpg', 'path': 'heibaitx7.jpg'},
    {'name': 'heibaitx8.jpg', 'path': 'heibaitx8.jpg'},
    {'name': 'heibaitx9.jpg', 'path': 'heibaitx9.jpg'},
    {'name': 'heibaitx10.jpg', 'path': 'heibaitx10.jpg'},
    {'name': 'heibaitx11.jpg', 'path': 'heibaitx11.jpg'},
    {'name': 'heibaitx12.jpg', 'path': 'heibaitx12.jpg'},
    {'name': 'heibaiwz1.jpg', 'path': 'heibaiwz1.jpg'},
    {'name': 'heibaiwz2.jpg', 'path': 'heibaiwz2.jpg'},
    {'name': 'heibaiwz3.jpg', 'path': 'heibaiwz3.jpg'},
    {'name': 'heibaiwz4.jpg', 'path': 'heibaiwz4.jpg'},
    {'name': 'heibaiwz5.jpg', 'path': 'heibaiwz5.jpg'},
    {'name': 'heibaiwz6.jpg', 'path': 'heibaiwz6.jpg'},
    {'name': 'heibaiwz7.jpg', 'path': 'heibaiwz7.jpg'},
    {'name': 'heibaiwz8.jpg', 'path': 'heibaiwz8.jpg'},
    {'name': 'heibaiwz9.jpg', 'path': 'heibaiwz9.jpg'},
    {'name': 'heibaiwz10.jpg', 'path': 'heibaiwz10.jpg'},
    {'name': 'heibaiwz11.jpg', 'path': 'heibaiwz11.jpg'},
    {'name': 'heibaiwz12.jpg', 'path': 'heibaiwz12.jpg'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.1.3';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var Instruction1Clock;
var text;
var key_resp;
var study_routineClock;
var study_img;
var DistractionClock;
var distract_text;
var Instruction2Clock;
var text_2;
var key_resp_3;
var test1_routineClock;
var test1_img;
var key_resp_pref;
var BufferClock;
var fixation;
var test2_routineClock;
var image;
var key_resp_recon;
var GoodbyeClock;
var text_3;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "Instruction1"
  Instruction1Clock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: '欢迎参与实验！\n\n接下来屏幕会依次呈现一系列商标，\n请你认真观察每个商标，无需刻意记忆，完成后会有相关任务请你参与。\n\n按Q进入实验。',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "study_routine"
  study_routineClock = new util.Clock();
  study_img = new visual.ImageStim({
    win : psychoJS.window,
    name : 'study_img', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.5, 0.5],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  // Initialize components for Routine "Distraction"
  DistractionClock = new util.Clock();
  distract_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'distract_text',
    text: '学习阶段结束\n\n请在一分钟内，将这组数字在纸上或心里\n【由小到大】进行排序：\n29、6、18、2、23、10、33、15、31、4、\n26、12、35、8、20、3、32、1、27、34、7、19\n\n一分钟后自动进入下一环节',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "Instruction2"
  Instruction2Clock = new util.Clock();
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: '接下来的任务中，屏幕上会依次出现一些商标。\n任务一：请判断您是否喜欢它（F = 喜欢，J = 不喜欢）。\n任务二：请判断您在实验第一环节是否见过它（F = 见过，J = 没见过）。\n按空格键开始测验\n注：图片显示时间有限 请及时作答',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "test1_routine"
  test1_routineClock = new util.Clock();
  test1_img = new visual.ImageStim({
    win : psychoJS.window,
    name : 'test1_img', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.5, 0.5],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_resp_pref = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Buffer"
  BufferClock = new util.Clock();
  fixation = new visual.TextStim({
    win: psychoJS.window,
    name: 'fixation',
    text: '【请准备进行再认判断】',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "test2_routine"
  test2_routineClock = new util.Clock();
  image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.5, 0.5],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_resp_recon = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Goodbye"
  GoodbyeClock = new util.Clock();
  text_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_3',
    text: '实验到此结束，非常感谢您的参与！',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var Instruction1MaxDurationReached;
var _key_resp_allKeys;
var Instruction1MaxDuration;
var Instruction1Components;
function Instruction1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instruction1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Instruction1Clock.reset();
    routineTimer.reset();
    Instruction1MaxDurationReached = false;
    // update component parameters for each repeat
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('Instruction1.started', globalClock.getTime());
    Instruction1MaxDuration = null
    // keep track of which components have finished
    Instruction1Components = [];
    Instruction1Components.push(text);
    Instruction1Components.push(key_resp);
    
    for (const thisComponent of Instruction1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function Instruction1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instruction1' ---
    // get current time
    t = Instruction1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // if text is active this frame...
    if (text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof ['q','space'] === 'string' ? [['q','space']] : ['q','space'], 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of Instruction1Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Instruction1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instruction1' ---
    for (const thisComponent of Instruction1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Instruction1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "Instruction1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var outer_study_loop;
function outer_study_loopLoopBegin(outer_study_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    outer_study_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 2, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'outer_study_loop'
    });
    psychoJS.experiment.addLoop(outer_study_loop); // add the loop to the experiment
    currentLoop = outer_study_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisOuter_study_loop of outer_study_loop) {
      snapshot = outer_study_loop.getSnapshot();
      outer_study_loopLoopScheduler.add(importConditions(snapshot));
      const study_loopLoopScheduler = new Scheduler(psychoJS);
      outer_study_loopLoopScheduler.add(study_loopLoopBegin(study_loopLoopScheduler, snapshot));
      outer_study_loopLoopScheduler.add(study_loopLoopScheduler);
      outer_study_loopLoopScheduler.add(study_loopLoopEnd);
      outer_study_loopLoopScheduler.add(outer_study_loopLoopEndIteration(outer_study_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


var study_loop;
function study_loopLoopBegin(study_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    study_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'study_list.xlsx',
      seed: undefined, name: 'study_loop'
    });
    psychoJS.experiment.addLoop(study_loop); // add the loop to the experiment
    currentLoop = study_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisStudy_loop of study_loop) {
      snapshot = study_loop.getSnapshot();
      study_loopLoopScheduler.add(importConditions(snapshot));
      study_loopLoopScheduler.add(study_routineRoutineBegin(snapshot));
      study_loopLoopScheduler.add(study_routineRoutineEachFrame());
      study_loopLoopScheduler.add(study_routineRoutineEnd(snapshot));
      study_loopLoopScheduler.add(study_loopLoopEndIteration(study_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function study_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(study_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function study_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


async function outer_study_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(outer_study_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function outer_study_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var test_loop;
function test_loopLoopBegin(test_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    test_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'test_list.xlsx',
      seed: undefined, name: 'test_loop'
    });
    psychoJS.experiment.addLoop(test_loop); // add the loop to the experiment
    currentLoop = test_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTest_loop of test_loop) {
      snapshot = test_loop.getSnapshot();
      test_loopLoopScheduler.add(importConditions(snapshot));
      test_loopLoopScheduler.add(test1_routineRoutineBegin(snapshot));
      test_loopLoopScheduler.add(test1_routineRoutineEachFrame());
      test_loopLoopScheduler.add(test1_routineRoutineEnd(snapshot));
      test_loopLoopScheduler.add(BufferRoutineBegin(snapshot));
      test_loopLoopScheduler.add(BufferRoutineEachFrame());
      test_loopLoopScheduler.add(BufferRoutineEnd(snapshot));
      test_loopLoopScheduler.add(test2_routineRoutineBegin(snapshot));
      test_loopLoopScheduler.add(test2_routineRoutineEachFrame());
      test_loopLoopScheduler.add(test2_routineRoutineEnd(snapshot));
      test_loopLoopScheduler.add(test_loopLoopEndIteration(test_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function test_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(test_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function test_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var study_routineMaxDurationReached;
var study_routineMaxDuration;
var study_routineComponents;
function study_routineRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'study_routine' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    study_routineClock.reset(routineTimer.getTime());
    routineTimer.add(3.000000);
    study_routineMaxDurationReached = false;
    // update component parameters for each repeat
    study_img.setImage(stim_img);
    psychoJS.experiment.addData('study_routine.started', globalClock.getTime());
    study_routineMaxDuration = null
    // keep track of which components have finished
    study_routineComponents = [];
    study_routineComponents.push(study_img);
    
    for (const thisComponent of study_routineComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function study_routineRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'study_routine' ---
    // get current time
    t = study_routineClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *study_img* updates
    if (t >= 0.0 && study_img.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      study_img.tStart = t;  // (not accounting for frame time here)
      study_img.frameNStart = frameN;  // exact frame index
      
      study_img.setAutoDraw(true);
    }
    
    
    // if study_img is active this frame...
    if (study_img.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (study_img.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      study_img.tStop = t;  // not accounting for scr refresh
      study_img.frameNStop = frameN;  // exact frame index
      // update status
      study_img.status = PsychoJS.Status.FINISHED;
      study_img.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of study_routineComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function study_routineRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'study_routine' ---
    for (const thisComponent of study_routineComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('study_routine.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (study_routineMaxDurationReached) {
        study_routineClock.add(study_routineMaxDuration);
    } else {
        study_routineClock.add(3.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var DistractionMaxDurationReached;
var DistractionMaxDuration;
var DistractionComponents;
function DistractionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Distraction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    DistractionClock.reset(routineTimer.getTime());
    routineTimer.add(60.000000);
    DistractionMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('Distraction.started', globalClock.getTime());
    DistractionMaxDuration = null
    // keep track of which components have finished
    DistractionComponents = [];
    DistractionComponents.push(distract_text);
    
    for (const thisComponent of DistractionComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function DistractionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Distraction' ---
    // get current time
    t = DistractionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *distract_text* updates
    if (t >= 0.0 && distract_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      distract_text.tStart = t;  // (not accounting for frame time here)
      distract_text.frameNStart = frameN;  // exact frame index
      
      distract_text.setAutoDraw(true);
    }
    
    
    // if distract_text is active this frame...
    if (distract_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 60.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (distract_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      distract_text.tStop = t;  // not accounting for scr refresh
      distract_text.frameNStop = frameN;  // exact frame index
      // update status
      distract_text.status = PsychoJS.Status.FINISHED;
      distract_text.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of DistractionComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function DistractionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Distraction' ---
    for (const thisComponent of DistractionComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Distraction.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (DistractionMaxDurationReached) {
        DistractionClock.add(DistractionMaxDuration);
    } else {
        DistractionClock.add(60.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Instruction2MaxDurationReached;
var _key_resp_3_allKeys;
var Instruction2MaxDuration;
var Instruction2Components;
function Instruction2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instruction2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Instruction2Clock.reset();
    routineTimer.reset();
    Instruction2MaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_3.keys = undefined;
    key_resp_3.rt = undefined;
    _key_resp_3_allKeys = [];
    psychoJS.experiment.addData('Instruction2.started', globalClock.getTime());
    Instruction2MaxDuration = null
    // keep track of which components have finished
    Instruction2Components = [];
    Instruction2Components.push(text_2);
    Instruction2Components.push(key_resp_3);
    
    for (const thisComponent of Instruction2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function Instruction2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instruction2' ---
    // get current time
    t = Instruction2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_2* updates
    if (t >= 0.0 && text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_2.tStart = t;  // (not accounting for frame time here)
      text_2.frameNStart = frameN;  // exact frame index
      
      text_2.setAutoDraw(true);
    }
    
    
    // if text_2 is active this frame...
    if (text_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_3* updates
    if (t >= 0.0 && key_resp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_3.tStart = t;  // (not accounting for frame time here)
      key_resp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.clearEvents(); });
    }
    
    // if key_resp_3 is active this frame...
    if (key_resp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_3.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_3_allKeys = _key_resp_3_allKeys.concat(theseKeys);
      if (_key_resp_3_allKeys.length > 0) {
        key_resp_3.keys = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_3.rt = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].rt;
        key_resp_3.duration = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of Instruction2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Instruction2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instruction2' ---
    for (const thisComponent of Instruction2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Instruction2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_3.keys', key_resp_3.keys);
    if (typeof key_resp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_3.rt', key_resp_3.rt);
        psychoJS.experiment.addData('key_resp_3.duration', key_resp_3.duration);
        routineTimer.reset();
        }
    
    key_resp_3.stop();
    // the Routine "Instruction2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var test1_routineMaxDurationReached;
var _key_resp_pref_allKeys;
var test1_routineMaxDuration;
var test1_routineComponents;
function test1_routineRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test1_routine' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    test1_routineClock.reset();
    routineTimer.reset();
    test1_routineMaxDurationReached = false;
    // update component parameters for each repeat
    test1_img.setImage(test_img);
    key_resp_pref.keys = undefined;
    key_resp_pref.rt = undefined;
    _key_resp_pref_allKeys = [];
    psychoJS.experiment.addData('test1_routine.started', globalClock.getTime());
    test1_routineMaxDuration = null
    // keep track of which components have finished
    test1_routineComponents = [];
    test1_routineComponents.push(test1_img);
    test1_routineComponents.push(key_resp_pref);
    
    for (const thisComponent of test1_routineComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function test1_routineRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test1_routine' ---
    // get current time
    t = test1_routineClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *test1_img* updates
    if (t >= 0.0 && test1_img.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      test1_img.tStart = t;  // (not accounting for frame time here)
      test1_img.frameNStart = frameN;  // exact frame index
      
      test1_img.setAutoDraw(true);
    }
    
    
    // if test1_img is active this frame...
    if (test1_img.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 7.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (test1_img.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      test1_img.tStop = t;  // not accounting for scr refresh
      test1_img.frameNStop = frameN;  // exact frame index
      // update status
      test1_img.status = PsychoJS.Status.FINISHED;
      test1_img.setAutoDraw(false);
    }
    
    
    // *key_resp_pref* updates
    if (t >= 0.0 && key_resp_pref.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_pref.tStart = t;  // (not accounting for frame time here)
      key_resp_pref.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_pref.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_pref.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_pref.clearEvents(); });
    }
    
    // if key_resp_pref is active this frame...
    if (key_resp_pref.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_pref.getKeys({
        keyList: typeof ['f','j'] === 'string' ? [['f','j']] : ['f','j'], 
        waitRelease: false
      });
      _key_resp_pref_allKeys = _key_resp_pref_allKeys.concat(theseKeys);
      if (_key_resp_pref_allKeys.length > 0) {
        key_resp_pref.keys = _key_resp_pref_allKeys[_key_resp_pref_allKeys.length - 1].name;  // just the last key pressed
        key_resp_pref.rt = _key_resp_pref_allKeys[_key_resp_pref_allKeys.length - 1].rt;
        key_resp_pref.duration = _key_resp_pref_allKeys[_key_resp_pref_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of test1_routineComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function test1_routineRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test1_routine' ---
    for (const thisComponent of test1_routineComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('test1_routine.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_pref.corr, level);
    }
    psychoJS.experiment.addData('key_resp_pref.keys', key_resp_pref.keys);
    if (typeof key_resp_pref.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_pref.rt', key_resp_pref.rt);
        psychoJS.experiment.addData('key_resp_pref.duration', key_resp_pref.duration);
        routineTimer.reset();
        }
    
    key_resp_pref.stop();
    // the Routine "test1_routine" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var BufferMaxDurationReached;
var BufferMaxDuration;
var BufferComponents;
function BufferRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Buffer' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    BufferClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    BufferMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('Buffer.started', globalClock.getTime());
    BufferMaxDuration = null
    // keep track of which components have finished
    BufferComponents = [];
    BufferComponents.push(fixation);
    
    for (const thisComponent of BufferComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function BufferRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Buffer' ---
    // get current time
    t = BufferClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fixation* updates
    if (t >= 0.0 && fixation.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fixation.tStart = t;  // (not accounting for frame time here)
      fixation.frameNStart = frameN;  // exact frame index
      
      fixation.setAutoDraw(true);
    }
    
    
    // if fixation is active this frame...
    if (fixation.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fixation.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fixation.tStop = t;  // not accounting for scr refresh
      fixation.frameNStop = frameN;  // exact frame index
      // update status
      fixation.status = PsychoJS.Status.FINISHED;
      fixation.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of BufferComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function BufferRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Buffer' ---
    for (const thisComponent of BufferComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Buffer.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (BufferMaxDurationReached) {
        BufferClock.add(BufferMaxDuration);
    } else {
        BufferClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var test2_routineMaxDurationReached;
var _key_resp_recon_allKeys;
var test2_routineMaxDuration;
var test2_routineComponents;
function test2_routineRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test2_routine' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    test2_routineClock.reset();
    routineTimer.reset();
    test2_routineMaxDurationReached = false;
    // update component parameters for each repeat
    image.setImage(test_img);
    key_resp_recon.keys = undefined;
    key_resp_recon.rt = undefined;
    _key_resp_recon_allKeys = [];
    psychoJS.experiment.addData('test2_routine.started', globalClock.getTime());
    test2_routineMaxDuration = null
    // keep track of which components have finished
    test2_routineComponents = [];
    test2_routineComponents.push(image);
    test2_routineComponents.push(key_resp_recon);
    
    for (const thisComponent of test2_routineComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function test2_routineRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test2_routine' ---
    // get current time
    t = test2_routineClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *image* updates
    if (t >= 0.0 && image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image.tStart = t;  // (not accounting for frame time here)
      image.frameNStart = frameN;  // exact frame index
      
      image.setAutoDraw(true);
    }
    
    
    // if image is active this frame...
    if (image.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 7.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (image.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      image.tStop = t;  // not accounting for scr refresh
      image.frameNStop = frameN;  // exact frame index
      // update status
      image.status = PsychoJS.Status.FINISHED;
      image.setAutoDraw(false);
    }
    
    
    // *key_resp_recon* updates
    if (t >= 0.0 && key_resp_recon.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_recon.tStart = t;  // (not accounting for frame time here)
      key_resp_recon.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_recon.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_recon.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_recon.clearEvents(); });
    }
    
    // if key_resp_recon is active this frame...
    if (key_resp_recon.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_recon.getKeys({
        keyList: typeof ['f','j'] === 'string' ? [['f','j']] : ['f','j'], 
        waitRelease: false
      });
      _key_resp_recon_allKeys = _key_resp_recon_allKeys.concat(theseKeys);
      if (_key_resp_recon_allKeys.length > 0) {
        key_resp_recon.keys = _key_resp_recon_allKeys[_key_resp_recon_allKeys.length - 1].name;  // just the last key pressed
        key_resp_recon.rt = _key_resp_recon_allKeys[_key_resp_recon_allKeys.length - 1].rt;
        key_resp_recon.duration = _key_resp_recon_allKeys[_key_resp_recon_allKeys.length - 1].duration;
        // was this correct?
        if (key_resp_recon.keys == corr_ans) {
            key_resp_recon.corr = 1;
        } else {
            key_resp_recon.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of test2_routineComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function test2_routineRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test2_routine' ---
    for (const thisComponent of test2_routineComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('test2_routine.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (key_resp_recon.keys === undefined) {
      if (['None','none',undefined].includes(corr_ans)) {
         key_resp_recon.corr = 1;  // correct non-response
      } else {
         key_resp_recon.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_recon.corr, level);
    }
    psychoJS.experiment.addData('key_resp_recon.keys', key_resp_recon.keys);
    psychoJS.experiment.addData('key_resp_recon.corr', key_resp_recon.corr);
    if (typeof key_resp_recon.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_recon.rt', key_resp_recon.rt);
        psychoJS.experiment.addData('key_resp_recon.duration', key_resp_recon.duration);
        routineTimer.reset();
        }
    
    key_resp_recon.stop();
    // the Routine "test2_routine" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var GoodbyeMaxDurationReached;
var GoodbyeMaxDuration;
var GoodbyeComponents;
function GoodbyeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Goodbye' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    GoodbyeClock.reset(routineTimer.getTime());
    routineTimer.add(3.000000);
    GoodbyeMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('Goodbye.started', globalClock.getTime());
    GoodbyeMaxDuration = null
    // keep track of which components have finished
    GoodbyeComponents = [];
    GoodbyeComponents.push(text_3);
    
    for (const thisComponent of GoodbyeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function GoodbyeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Goodbye' ---
    // get current time
    t = GoodbyeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_3* updates
    if (t >= 0.0 && text_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_3.tStart = t;  // (not accounting for frame time here)
      text_3.frameNStart = frameN;  // exact frame index
      
      text_3.setAutoDraw(true);
    }
    
    
    // if text_3 is active this frame...
    if (text_3.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_3.tStop = t;  // not accounting for scr refresh
      text_3.frameNStop = frameN;  // exact frame index
      // update status
      text_3.status = PsychoJS.Status.FINISHED;
      text_3.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of GoodbyeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function GoodbyeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Goodbye' ---
    for (const thisComponent of GoodbyeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Goodbye.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (GoodbyeMaxDurationReached) {
        GoodbyeClock.add(GoodbyeMaxDuration);
    } else {
        GoodbyeClock.add(3.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
