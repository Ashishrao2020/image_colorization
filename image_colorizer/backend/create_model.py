import torch
from model import ColorNet

model = ColorNet()
torch.save(model.state_dict(), "colorizer2.pth")

print("colorizer.pth created ✅")