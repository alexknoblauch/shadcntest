import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";



const Todolist = () => {
    return (
        <div>
            {/* Calendar Section */}
            <div>Todo List</div>
            
            {/* List Section */}
            <ScrollArea className="max-h-[400px] mt-4 overflow-y-auto elegant-scrollbar">
                {/* List Item */}
                <Card className="p-4 mb-2 ">
                    <div className="flex items-center gap-4">
                        <Checkbox id="item1" defaultChecked />
                        <label 
                            htmlFor="item1" 
                            className="text-sm text-muted-foreground"
                        >
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                        </label>
                    </div>
                </Card>
                
                {/* Weitere List Items hier hinzufügen */}
                <Card className="p-4 mb-2">
                    <div className="flex items-center gap-4">
                        <Checkbox id="item2" />
                        <label 
                            htmlFor="item2" 
                            className="text-sm text-muted-foreground"
                        >
                            Zweites Todo Item
                        </label>
                    </div>
                </Card>
                
                <Card className="p-4 mb-2">
                    <div className="flex items-center gap-4">
                        <Checkbox id="item3" />
                        <label 
                            htmlFor="item3" 
                            className="text-sm text-muted-foreground"
                        >
                            Drittes Todo Item
                        </label>
                    </div>
                </Card>
                
                {/* Mehr Items für Scroll-Effekt */}
                {Array.from({ length: 10 }).map((_, index) => (
                    <Card key={index + 4} className="p-4 mb-2">
                        <div className="flex items-center gap-4">
                            <Checkbox id={`item-${index + 4}`} />
                            <label 
                                htmlFor={`item-${index + 4}`}
                                className="text-sm text-muted-foreground"
                            >
                                Todo Item {index + 4}: Lorem ipsum dolor sit amet
                            </label>
                        </div>
                    </Card>
                ))}
            </ScrollArea>
        </div>
    );
};

export default Todolist;