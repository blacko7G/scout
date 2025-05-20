import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Button, Radio, RadioGroup } from "@heroui/react";
import { Icon } from "@iconify/react";

interface TriviaQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface TriviaCardProps {
  question: TriviaQuestion;
  onAnswer: (questionId: string, selectedOption: number, isCorrect: boolean) => void;
}

const TriviaCard: React.FC<TriviaCardProps> = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = React.useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = React.useState(false);
  const [isCorrect, setIsCorrect] = React.useState(false);
  
  const handleSubmit = () => {
    if (selectedOption !== null) {
      const selectedIndex = parseInt(selectedOption);
      const correct = selectedIndex === question.correctAnswer;
      setIsCorrect(correct);
      setHasAnswered(true);
      onAnswer(question.id, selectedIndex, correct);
    }
  };
  
  return (
    <Card className="border border-divider overflow-visible">
      <CardBody>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">Football Trivia</h3>
            <div className="flex items-center gap-1 text-warning">
              <Icon icon="lucide:brain" />
              <span className="text-sm">Test Your Knowledge</span>
            </div>
          </div>
          
          <div className="bg-default-50 p-4 rounded-lg">
            <p className="font-medium">{question.question}</p>
          </div>
          
          <RadioGroup
            value={selectedOption}
            onValueChange={setSelectedOption}
            isDisabled={hasAnswered}
          >
            {question.options.map((option, index) => (
              <Radio
                key={index}
                value={index.toString()}
                className={`${
                  hasAnswered && index === question.correctAnswer
                    ? "text-success"
                    : hasAnswered && parseInt(selectedOption || "0") === index && index !== question.correctAnswer
                    ? "text-danger"
                    : ""
                }`}
              >
                {option}
                {hasAnswered && index === question.correctAnswer && (
                  <Icon icon="lucide:check-circle" className="ml-2 text-success" />
                )}
                {hasAnswered && parseInt(selectedOption || "0") === index && index !== question.correctAnswer && (
                  <Icon icon="lucide:x-circle" className="ml-2 text-danger" />
                )}
              </Radio>
            ))}
          </RadioGroup>
          
          {hasAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`p-3 rounded-md ${isCorrect ? "bg-success-100 text-success-700" : "bg-danger-100 text-danger-700"}`}
            >
              <div className="flex items-center gap-2 font-medium mb-1">
                <Icon icon={isCorrect ? "lucide:check-circle" : "lucide:alert-circle"} />
                <span>{isCorrect ? "Correct!" : "Incorrect!"}</span>
              </div>
              <p className="text-sm">{question.explanation}</p>
            </motion.div>
          )}
        </div>
      </CardBody>
      
      <CardFooter className="border-t border-divider pt-3">
        {!hasAnswered ? (
          <Button
            color="primary"
            className="w-full"
            isDisabled={selectedOption === null}
            onPress={handleSubmit}
          >
            Submit Answer
          </Button>
        ) : (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <>
                  <Icon icon="lucide:coins" className="text-warning" />
                  <span className="text-success font-medium">+10 NaijaCoins earned!</span>
                </>
              ) : (
                <span className="text-default-500">Better luck next time!</span>
              )}
            </div>
            <Button
              color="primary"
              variant="flat"
              endContent={<Icon icon="lucide:chevron-right" />}
            >
              Next Question
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default TriviaCard;