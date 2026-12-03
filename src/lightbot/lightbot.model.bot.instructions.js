// Instruction "classes" used by both the editor (to build a program) and the bot (to execute it).

/**
 * Cria o conjunto de instruções que o jogador pode usar para programar o LightBot.
 *
 * Cada instrução é uma "classe" (função construtora) que herda de `Instruction`
 * e possui:
 *  - `instructionName`: identificador estático usado pelo editor, pela animação
 *    do robô e pelos testes (ex.: `instructions.WalkInstruction.instructionName`);
 *  - `name`: o mesmo identificador, disponível em cada instância.
 *
 * Para criar um novo comando, siga o padrão das instruções abaixo e trate o
 * novo `instructionName` no `animate()` do robô (lightbot.view.canvas.bot.js).
 *
 * @returns {Object<string, Function>} mapa com as classes de instrução
 *   (`WalkInstruction`, `JumpInstruction`, `LightInstruction`,
 *   `TurnLeftInstruction`, `TurnRightInstruction` e `RepeatInstruction`).
 */
export function createBotInstructions() {
  var instructions = {};

  /**
   * Base de todas as instruções.
   * @param {string} name identificador da instrução (ex.: "walk")
   */
  function Instruction(name) {
    this.name = name;
  }

  /** Anda uma casa para a frente, na direção em que o robô está olhando, se a altura das duas casas for a mesma. */
  instructions.WalkInstruction = function() {};
  instructions.WalkInstruction.instructionName = 'walk';
  instructions.WalkInstruction.prototype = new Instruction(instructions.WalkInstruction.instructionName);
  instructions.WalkInstruction.prototype.constructor = instructions.WalkInstruction;

  /** Pula para a casa da frente se ela estiver exatamente um nível acima ou em qualquer nível abaixo da atual. */
  instructions.JumpInstruction = function() {};
  instructions.JumpInstruction.instructionName = 'jump';
  instructions.JumpInstruction.prototype = new Instruction(instructions.JumpInstruction.instructionName);
  instructions.JumpInstruction.prototype.constructor = instructions.JumpInstruction;

  /** Alterna o estado (aceso/apagado) do bloco de luz em que o robô está parado. */
  instructions.LightInstruction = function() {};
  instructions.LightInstruction.instructionName = 'light';
  instructions.LightInstruction.prototype = new Instruction(instructions.LightInstruction.instructionName);
  instructions.LightInstruction.prototype.constructor = instructions.LightInstruction;

  /** Gira o robô 90 graus para a esquerda, sem sair da casa. */
  instructions.TurnLeftInstruction = function() {};
  instructions.TurnLeftInstruction.instructionName = 'turnLeft';
  instructions.TurnLeftInstruction.prototype = new Instruction(instructions.TurnLeftInstruction.instructionName);
  instructions.TurnLeftInstruction.prototype.constructor = instructions.TurnLeftInstruction;

  /** Gira o robô 90 graus para a direita, sem sair da casa. */
  instructions.TurnRightInstruction = function() {};
  instructions.TurnRightInstruction.instructionName = 'turnRight';
  instructions.TurnRightInstruction.prototype = new Instruction(instructions.TurnRightInstruction.instructionName);
  instructions.TurnRightInstruction.prototype.constructor = instructions.TurnRightInstruction;

  /**
   * Repete um bloco de instruções.
   * @param {number} counter quantas vezes o corpo é executado
   * @param {Array} body instruções que formam o corpo da repetição
   */
  instructions.RepeatInstruction = function(counter, body) {
    this.counter = counter;
    this.body = body;
  };
  instructions.RepeatInstruction.instructionName = 'repeat';
  instructions.RepeatInstruction.prototype = new Instruction(instructions.RepeatInstruction.instructionName);
  instructions.RepeatInstruction.prototype.constructor = instructions.RepeatInstruction;

  return instructions;
}
