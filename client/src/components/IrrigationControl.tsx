import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Droplets, Clock, Gauge, Play, Pause, Calendar } from "lucide-react";

export default function IrrigationControl() {
  const [enabled, setEnabled] = useState(false);
  const [zone, setZone] = useState("north");
  const [flowRate, setFlowRate] = useState<number[]>([50]);
  const [duration, setDuration] = useState(20);
  const [startTime, setStartTime] = useState("");
  const [soilMoisture, setSoilMoisture] = useState(42);
  const [isRunning, setIsRunning] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Irrigation Control</h2>
        <Badge variant={enabled ? "default" : "outline"}>
          {enabled ? "Enabled" : "Disabled"}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Gauge className="h-5 w-5" /> Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Droplets className="h-5 w-5" />
                <span>Soil moisture</span>
              </div>
              <span className="font-medium">{soilMoisture}%</span>
            </div>
            <Progress value={soilMoisture} />
            <div className="flex items-center justify-between">
              <span>System</span>
              <Switch checked={enabled} onCheckedChange={setEnabled} />
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => setIsRunning(true)} disabled={!enabled || isRunning} data-testid="irrigation-start">
                <Play className="h-4 w-4 mr-1" /> Start
              </Button>
              <Button size="sm" variant="outline" onClick={() => setIsRunning(false)} disabled={!isRunning} data-testid="irrigation-stop">
                <Pause className="h-4 w-4 mr-1" /> Stop
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <span className="text-sm text-muted-foreground">Zone</span>
                  <Select value={zone} onValueChange={setZone}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="north">North</SelectItem>
                      <SelectItem value="south">South</SelectItem>
                      <SelectItem value="east">East</SelectItem>
                      <SelectItem value="west">West</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <span className="text-sm text-muted-foreground">Start time</span>
                  <Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <span className="text-sm text-muted-foreground">Duration (minutes)</span>
                <Input type="number" min={1} max={120} value={duration} onChange={(e) => setDuration(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <span className="text-sm text-muted-foreground">Flow rate</span>
                <Slider value={flowRate} onValueChange={setFlowRate} min={0} max={100} step={5} />
                <div className="text-sm text-muted-foreground">{flowRate[0]}%</div>
              </div>
              <Button data-testid="irrigation-save">Save schedule</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" /> Upcoming</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm">{zone} zone</div>
              <div className="text-sm text-muted-foreground">{startTime || "--:--"}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm">Duration</div>
              <div className="text-sm text-muted-foreground">{duration}m</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm">Flow</div>
              <div className="text-sm text-muted-foreground">{flowRate[0]}%</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

